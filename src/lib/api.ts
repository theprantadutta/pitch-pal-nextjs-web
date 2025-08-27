const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5290/api';

export interface ProposalRequest {
  projectType: string;
  clientName: string;
  clientIndustry?: string;
  clientGoals?: string;
  budget?: number;
  timelineWeeks?: number;
  generateWithAI: boolean;
}

export interface ProposalResponse {
  id?: string;
  executiveSummary: string;
  deliverables: string;
  timelineBreakdown: string;
  pricingSection: string;
}

export interface SaveProposalRequest extends ProposalRequest {
  executiveSummary: string;
  deliverables: string;
  timelineBreakdown: string;
  pricingSection: string;
}

class ApiClient {
  private baseUrl: string;
  private authToken: string | null = null;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  setAuthToken(token: string | null) {
    this.authToken = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((options.headers as Record<string, string>) || {})
    };

    if (this.authToken) {
      headers.Authorization = `Bearer ${this.authToken}`;
    }

    const response = await fetch(url, {
      ...options,
      headers
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`API Error: ${response.status} - ${error}`);
    }

    return response.json();
  }

  // Proposal generation (public endpoint)
  async generateProposal(data: ProposalRequest): Promise<ProposalResponse> {
    return this.request<ProposalResponse>('/proposals/generate', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // Save proposal (requires auth)
  async saveProposal(data: SaveProposalRequest): Promise<{ id: string }> {
    return this.request<{ id: string }>('/proposals', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // Update proposal (requires auth)
  async updateProposal(id: string, data: Partial<SaveProposalRequest>): Promise<void> {
    return this.request<void>(`/proposals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  // Get user proposals (requires auth)
  async getUserProposals(): Promise<ProposalResponse[]> {
    return this.request<ProposalResponse[]>('/proposals');
  }

  // Get specific proposal (requires auth)
  async getProposal(id: string): Promise<ProposalResponse> {
    return this.request<ProposalResponse>(`/proposals/${id}`);
  }

  // Export to PDF
  async exportToPDF(data: SaveProposalRequest): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/proposals/export-pdf`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(this.authToken ? { Authorization: `Bearer ${this.authToken}` } : {})
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error('Failed to export PDF');
    }

    return response.blob();
  }

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    return this.request<{ status: string; timestamp: string }>('/health');
  }
}

export const apiClient = new ApiClient();