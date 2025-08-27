'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Download, Sparkles, Eye, EyeOff, AlertCircle, LogIn } from 'lucide-react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { useProposal } from '@/contexts/ProposalContext';
import { useAuth } from '@/contexts/AuthContext';
import AuthModal from '@/components/AuthModal';
import ThemeToggle from '@/components/ThemeToggle';

const projectTypes = [
  'Web Development',
  'Mobile App Development',
  'UI/UX Design',
  'Digital Marketing',
  'Brand Identity',
  'E-commerce Development',
  'SEO Optimization',
  'Content Creation',
  'Social Media Management',
  'Custom Software Development'
];

export default function CreateProposal() {
  const { state, actions } = useProposal();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [showPreview, setShowPreview] = useState(false);
  const [showSavePrompt, setShowSavePrompt] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Local form state for step 1
  const [formData, setFormData] = useState({
    projectType: '',
    clientName: '',
    clientCompany: '',
    clientIndustry: '',
    clientGoals: '',
    projectDescription: '',
    targetAudience: '',
    keyFeatures: '',
    successMetrics: '',
    competitors: '',
    budget: '',
    timelineWeeks: '',
    urgency: 'normal',
    additionalRequirements: '',
    generateWithAI: true
  });

  // Auto-save for authenticated users, show save prompt for unauthenticated users
  useEffect(() => {
    if (user && state.hasUnsavedChanges && state.currentProposal) {
      const timer = setTimeout(() => {
        actions.saveProposal();
      }, 5000); // Auto-save after 5 seconds for authenticated users

      return () => clearTimeout(timer);
    } else if (!user && state.hasUnsavedChanges && !showSavePrompt) {
      const timer = setTimeout(() => {
        setShowSavePrompt(true);
      }, 10000); // Show save prompt after 10 seconds for unauthenticated users

      return () => clearTimeout(timer);
    }
  }, [user, state.hasUnsavedChanges, actions, showSavePrompt]);

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateProposal = async () => {
    try {
      const proposalRequest = {
        projectType: formData.projectType,
        clientName: formData.clientName,
        clientCompany: formData.clientCompany || '',
        clientIndustry: formData.clientIndustry || '',
        clientGoals: formData.clientGoals || '',
        projectDescription: formData.projectDescription || '',
        targetAudience: formData.targetAudience || '',
        keyFeatures: formData.keyFeatures || '',
        successMetrics: formData.successMetrics || '',
        competitors: formData.competitors || '',
        urgency: formData.urgency,
        additionalRequirements: formData.additionalRequirements || '',
        budget: parseFloat(formData.budget) || 0,
        timelineWeeks: parseInt(formData.timelineWeeks) || 0,
        generateWithAI: formData.generateWithAI
      };

      await actions.generateProposal(proposalRequest);
      setStep(2);
    } catch (error) {
      console.error('Failed to generate proposal:', error);
    }
  };

  const handleSave = () => {
    if (user && state.currentProposal) {
      actions.saveProposal();
    } else {
      setAuthModalOpen(true);
    }
  };

  const exportToPDF = async () => {
    try {
      await actions.exportToPDF();
    } catch (error) {
      console.error('Failed to export PDF:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 text-slate-600 dark:text-white/80 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </motion.button>
            </Link>
            <div className="w-px h-6 bg-slate-300 dark:bg-white/20"></div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
              Create Proposal
            </h1>
          </div>
          
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            
            {!user && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setAuthModalOpen(true)}
                className="flex items-center space-x-2 px-3 py-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300"
              >
                <LogIn className="w-4 h-4" />
                <span className="text-sm">Sign in to save</span>
              </motion.button>
            )}
            
            {user && (
              <div className="text-sm text-slate-600 dark:text-white/80">
                Welcome, {user.displayName || user.email}
              </div>
            )}
            
            {state.hasUnsavedChanges && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center space-x-2 text-amber-600 dark:text-amber-400"
              >
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm">Unsaved changes</span>
              </motion.div>
            )}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              disabled={state.isLoading}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{user ? 'Save' : 'Save (Sign in)'}</span>
            </motion.button>
            
            {step === 2 && (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowPreview(!showPreview)}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/70"
                >
                  {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  <span>{showPreview ? 'Edit' : 'Preview'}</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={exportToPDF}
                  disabled={state.isLoading}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg disabled:opacity-50"
                >
                  {state.isLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  <span>Export PDF</span>
                </motion.button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Error Display */}
      {state.error && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-400 px-6 py-4 mx-6 mt-4 rounded-lg"
        >
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5" />
            <span>{state.error}</span>
          </div>
        </motion.div>
      )}

      {/* Save Prompt Modal */}
      {showSavePrompt && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md mx-4 text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Save className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Save Your Progress?
            </h3>
            <p className="text-slate-600 dark:text-white/70 mb-6">
              Sign in to save your proposal and continue working on it later. Without signing in, your progress will be lost.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowSavePrompt(false)}
                className="flex-1 px-4 py-2 text-slate-600 dark:text-white/80 border border-slate-300 dark:border-white/20 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5"
              >
                Continue Without Saving
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg"
              >
                {user ? 'Save Progress' : 'Sign In to Save'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-8">
        {step === 1 ? (
          /* Step 1: Form Input */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                Let's Create Your Proposal
              </h2>
              <p className="text-slate-600 dark:text-white/70">
                Fill in the details below and our AI will generate a professional proposal for you.
              </p>
            </div>

            <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 dark:border-white/10 shadow-sm">
              <form onSubmit={(e) => { e.preventDefault(); generateProposal(); }} className="space-y-6">
                {/* Project Type */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-white/80 mb-2">
                    Project Type *
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => updateFormData('projectType', e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white"
                  >
                    <option value="">Select a project type</option>
                    {projectTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Client Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-white/80 mb-2">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => updateFormData('clientName', e.target.value)}
                    required
                    placeholder="Enter client name"
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white"
                  />
                </div>

                {/* Client Industry */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-white/80 mb-2">
                    Client Industry
                  </label>
                  <input
                    type="text"
                    value={formData.clientIndustry}
                    onChange={(e) => updateFormData('clientIndustry', e.target.value)}
                    placeholder="e.g. Healthcare, E-commerce, Finance"
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white"
                  />
                </div>

                {/* Client Goals */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-white/80 mb-2">
                    Client Goals & Objectives
                  </label>
                  <textarea
                    value={formData.clientGoals}
                    onChange={(e) => updateFormData('clientGoals', e.target.value)}
                    placeholder="What does your client want to achieve with this project?"
                    rows={4}
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Budget */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-white/80 mb-2">
                      Project Budget ($)
                    </label>
                    <input
                      type="number"
                      value={formData.budget}
                      onChange={(e) => updateFormData('budget', e.target.value)}
                      placeholder="10000"
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white"
                    />
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-white/80 mb-2">
                      Timeline (Weeks)
                    </label>
                    <input
                      type="number"
                      value={formData.timelineWeeks}
                      onChange={(e) => updateFormData('timelineWeeks', e.target.value)}
                      placeholder="8"
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                {/* AI Toggle */}
                <div className="flex items-center space-x-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <input
                    type="checkbox"
                    id="generateWithAI"
                    checked={formData.generateWithAI}
                    onChange={(e) => updateFormData('generateWithAI', e.target.checked)}
                    className="w-5 h-5 text-purple-600 border-purple-300 rounded focus:ring-purple-500"
                  />
                  <label htmlFor="generateWithAI" className="flex items-center space-x-2 text-sm text-slate-700 dark:text-white/80">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    <span>Generate content with AI (Recommended)</span>
                  </label>
                </div>

                <motion.button
                  type="submit"
                  disabled={state.isLoading || !formData.projectType || !formData.clientName}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {state.isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Generating with AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Generate Proposal</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        ) : (
          /* Step 2: Content Editor/Preview */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {!showPreview ? (
              /* Editor Mode */
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-2"
              >
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    Review & Edit Your Proposal
                  </h2>
                  <p className="text-slate-600 dark:text-white/70">
                    Make any adjustments to the AI-generated content below.
                  </p>
                </div>

                <div className="space-y-8">
                  {/* Executive Summary */}
                  <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                      Executive Summary
                    </h3>
                    <textarea
                      value={state.currentProposal?.generatedContent.executiveSummary || ''}
                      onChange={(e) => actions.updateGeneratedContent('executiveSummary', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white resize-none"
                    />
                  </div>

                  {/* Deliverables */}
                  <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                      Project Deliverables
                    </h3>
                    <textarea
                      value={state.currentProposal?.generatedContent.deliverables || ''}
                      onChange={(e) => actions.updateGeneratedContent('deliverables', e.target.value)}
                      rows={6}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white resize-none"
                    />
                  </div>

                  {/* Timeline */}
                  <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                      Project Timeline
                    </h3>
                    <textarea
                      value={state.currentProposal?.generatedContent.timelineBreakdown || ''}
                      onChange={(e) => actions.updateGeneratedContent('timelineBreakdown', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white resize-none"
                    />
                  </div>

                  {/* Pricing */}
                  <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                      Pricing & Payment Terms
                    </h3>
                    <textarea
                      value={state.currentProposal?.generatedContent.pricingSection || ''}
                      onChange={(e) => actions.updateGeneratedContent('pricingSection', e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-slate-900 dark:text-white resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Preview Mode */
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-2"
              >
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    Proposal Preview
                  </h2>
                  <p className="text-slate-600 dark:text-white/70">
                    This is how your proposal will look when exported to PDF.
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-white/10 shadow-lg max-w-4xl mx-auto">
                  <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                      Project Proposal
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-white/70">
                      {state.currentProposal?.formData.projectType} for {state.currentProposal?.formData.clientName}
                    </p>
                  </div>

                  <div className="space-y-8">
                    <section>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                        Executive Summary
                      </h2>
                      <div className="prose dark:prose-invert max-w-none">
                        <div className="text-slate-700 dark:text-white/80">
                          <ReactMarkdown>
                            {state.currentProposal?.generatedContent.executiveSummary || ''}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                        Project Deliverables
                      </h2>
                      <div className="prose dark:prose-invert max-w-none">
                        <div className="text-slate-700 dark:text-white/80">
                          <ReactMarkdown>
                            {state.currentProposal?.generatedContent.deliverables || ''}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                        Project Timeline
                      </h2>
                      <div className="prose dark:prose-invert max-w-none">
                        <div className="text-slate-700 dark:text-white/80">
                          <ReactMarkdown>
                            {state.currentProposal?.generatedContent.timelineBreakdown || ''}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </section>

                    <section>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                        Pricing & Payment Terms
                      </h2>
                      <div className="prose dark:prose-invert max-w-none">
                        <div className="text-slate-700 dark:text-white/80">
                          <ReactMarkdown>
                            {state.currentProposal?.generatedContent.pricingSection || ''}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode="signin"
      />
    </div>
  );
}