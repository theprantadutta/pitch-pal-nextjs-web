'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { apiClient, ProposalRequest, ProposalResponse, SaveProposalRequest } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

interface ProposalState {
  currentProposal: {
    formData: ProposalRequest;
    generatedContent: ProposalResponse;
    id?: string;
    lastSaved?: Date;
  } | null;
  isLoading: boolean;
  error: string | null;
  hasUnsavedChanges: boolean;
  userProposals: ProposalResponse[];
  isAuthenticated: boolean;
}

type ProposalAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'UPDATE_FORM_DATA'; payload: Partial<ProposalRequest> }
  | { type: 'SET_GENERATED_CONTENT'; payload: ProposalResponse }
  | { type: 'UPDATE_GENERATED_CONTENT'; payload: Partial<ProposalResponse> }
  | { type: 'MARK_SAVED'; payload: { id: string; timestamp: Date } }
  | { type: 'MARK_UNSAVED' }
  | { type: 'SET_USER_PROPOSALS'; payload: ProposalResponse[] }
  | { type: 'SET_AUTHENTICATED'; payload: boolean }
  | { type: 'RESET_PROPOSAL' }
  | { type: 'LOAD_PROPOSAL'; payload: { formData: ProposalRequest; generatedContent: ProposalResponse; id?: string } };

const initialState: ProposalState = {
  currentProposal: null,
  isLoading: false,
  error: null,
  hasUnsavedChanges: false,
  userProposals: [],
  isAuthenticated: false
};

function proposalReducer(state: ProposalState, action: ProposalAction): ProposalState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    
    case 'UPDATE_FORM_DATA':
      return {
        ...state,
        currentProposal: state.currentProposal ? {
          ...state.currentProposal,
          formData: { ...state.currentProposal.formData, ...action.payload }
        } : {
          formData: { 
            projectType: '',
            clientName: '',
            clientIndustry: '',
            clientGoals: '',
            budget: 0,
            timelineWeeks: 0,
            generateWithAI: true,
            ...action.payload 
          },
          generatedContent: { executiveSummary: '', deliverables: '', timelineBreakdown: '', pricingSection: '' }
        },
        hasUnsavedChanges: true
      };
    
    case 'SET_GENERATED_CONTENT':
      return {
        ...state,
        currentProposal: state.currentProposal ? {
          ...state.currentProposal,
          generatedContent: action.payload
        } : null,
        hasUnsavedChanges: true
      };
    
    case 'UPDATE_GENERATED_CONTENT':
      return {
        ...state,
        currentProposal: state.currentProposal ? {
          ...state.currentProposal,
          generatedContent: { ...state.currentProposal.generatedContent, ...action.payload }
        } : null,
        hasUnsavedChanges: true
      };
    
    case 'MARK_SAVED':
      return {
        ...state,
        currentProposal: state.currentProposal ? {
          ...state.currentProposal,
          id: action.payload.id,
          lastSaved: action.payload.timestamp
        } : null,
        hasUnsavedChanges: false
      };
    
    case 'MARK_UNSAVED':
      return { ...state, hasUnsavedChanges: true };
    
    case 'SET_USER_PROPOSALS':
      return { ...state, userProposals: action.payload };
    
    case 'SET_AUTHENTICATED':
      return { ...state, isAuthenticated: action.payload };
    
    case 'RESET_PROPOSAL':
      return { 
        ...state, 
        currentProposal: null, 
        hasUnsavedChanges: false,
        error: null 
      };
    
    case 'LOAD_PROPOSAL':
      return {
        ...state,
        currentProposal: {
          formData: action.payload.formData,
          generatedContent: action.payload.generatedContent,
          id: action.payload.id,
          lastSaved: action.payload.id ? new Date() : undefined
        },
        hasUnsavedChanges: false
      };
    
    default:
      return state;
  }
}

const ProposalContext = createContext<{
  state: ProposalState;
  dispatch: React.Dispatch<ProposalAction>;
  actions: {
    generateProposal: (formData: ProposalRequest) => Promise<void>;
    saveProposal: () => Promise<void>;
    updateFormData: (field: keyof ProposalRequest, value: any) => void;
    updateGeneratedContent: (field: keyof ProposalResponse, value: string) => void;
    exportToPDF: () => Promise<void>;
    loadUserProposals: () => Promise<void>;
    loadProposal: (id: string) => Promise<void>;
    resetProposal: () => void;
  };
} | undefined>(undefined);

export function ProposalProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(proposalReducer, initialState);
  const { user } = useAuth();

  // Sync authentication state with auth context
  useEffect(() => {
    const syncAuth = async () => {
      if (user) {
        const token = await user.getIdToken();
        dispatch({ type: 'SET_AUTHENTICATED', payload: true });
        apiClient.setAuthToken(token);
      } else {
        dispatch({ type: 'SET_AUTHENTICATED', payload: false });
        apiClient.setAuthToken(null);
      }
    };
    
    syncAuth();
  }, [user]);

  // Auto-save functionality
  useEffect(() => {
    let saveTimer: NodeJS.Timeout;
    
    if (state.hasUnsavedChanges && state.isAuthenticated && state.currentProposal?.id) {
      // Auto-save every 10 seconds if there are unsaved changes and user is authenticated
      saveTimer = setTimeout(async () => {
        try {
          if (state.currentProposal) {
            const saveData: SaveProposalRequest = {
              ...state.currentProposal.formData,
              ...state.currentProposal.generatedContent
            };
            
            await apiClient.updateProposal(state.currentProposal.id!, saveData);
            dispatch({ type: 'MARK_SAVED', payload: { id: state.currentProposal.id!, timestamp: new Date() } });
          }
        } catch (error) {
          console.error('Auto-save failed:', error);
        }
      }, 10000);
    }

    return () => {
      if (saveTimer) {
        clearTimeout(saveTimer);
      }
    };
  }, [state.hasUnsavedChanges, state.isAuthenticated, state.currentProposal?.id]);

  const actions = {
    generateProposal: async (formData: ProposalRequest) => {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      
      try {
        const response = await apiClient.generateProposal(formData);
        dispatch({ type: 'UPDATE_FORM_DATA', payload: formData });
        dispatch({ type: 'SET_GENERATED_CONTENT', payload: response });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to generate proposal' });
        throw error;
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    },

    saveProposal: async () => {
      if (!state.currentProposal || !state.isAuthenticated) {
        throw new Error('Cannot save: not authenticated or no current proposal');
      }

      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });

      try {
        const saveData: SaveProposalRequest = {
          ...state.currentProposal.formData,
          ...state.currentProposal.generatedContent
        };

        if (state.currentProposal.id) {
          // Update existing proposal
          await apiClient.updateProposal(state.currentProposal.id, saveData);
          dispatch({ type: 'MARK_SAVED', payload: { id: state.currentProposal.id, timestamp: new Date() } });
        } else {
          // Create new proposal
          const result = await apiClient.saveProposal(saveData);
          dispatch({ type: 'MARK_SAVED', payload: { id: result.id, timestamp: new Date() } });
        }
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to save proposal' });
        throw error;
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    },

    updateFormData: (field: keyof ProposalRequest, value: any) => {
      dispatch({ type: 'UPDATE_FORM_DATA', payload: { [field]: value } });
    },

    updateGeneratedContent: (field: keyof ProposalResponse, value: string) => {
      dispatch({ type: 'UPDATE_GENERATED_CONTENT', payload: { [field]: value } });
    },

    exportToPDF: async () => {
      if (!state.currentProposal) {
        throw new Error('No proposal to export');
      }

      dispatch({ type: 'SET_LOADING', payload: true });
      
      try {
        const saveData: SaveProposalRequest = {
          ...state.currentProposal.formData,
          ...state.currentProposal.generatedContent
        };

        const blob = await apiClient.exportToPDF(saveData);
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${state.currentProposal.formData.clientName || 'proposal'}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to export PDF' });
        throw error;
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    },

    loadUserProposals: async () => {
      if (!state.isAuthenticated) return;

      dispatch({ type: 'SET_LOADING', payload: true });
      
      try {
        const proposals = await apiClient.getUserProposals();
        dispatch({ type: 'SET_USER_PROPOSALS', payload: proposals });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to load proposals' });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    },

    loadProposal: async (id: string) => {
      if (!state.isAuthenticated) {
        throw new Error('Authentication required');
      }

      dispatch({ type: 'SET_LOADING', payload: true });
      
      try {
        const proposal = await apiClient.getProposal(id);
        // Note: We'd need to modify the API to return form data as well
        // For now, we'll just load the generated content
        dispatch({ 
          type: 'LOAD_PROPOSAL', 
          payload: { 
            formData: {
              projectType: '',
              clientName: '',
              clientIndustry: '',
              clientGoals: '',
              budget: 0,
              timelineWeeks: 0,
              generateWithAI: true
            },
            generatedContent: proposal, 
            id 
          } 
        });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Failed to load proposal' });
        throw error;
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    },

    resetProposal: () => {
      dispatch({ type: 'RESET_PROPOSAL' });
    }
  };

  return (
    <ProposalContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </ProposalContext.Provider>
  );
}

export function useProposal() {
  const context = useContext(ProposalContext);
  if (!context) {
    throw new Error('useProposal must be used within a ProposalProvider');
  }
  return context;
}