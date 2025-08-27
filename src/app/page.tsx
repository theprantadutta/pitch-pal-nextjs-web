'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Sparkles, Zap, Users, FileText, Download, Star, LogIn, UserPlus } from 'lucide-react';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import AuthModal from '@/components/AuthModal';
import { useAuth } from '@/contexts/AuthContext';

const features = [
  {
    name: 'AI-Powered Content',
    description: 'Generate compelling proposal content using advanced AI that understands your industry and client needs.',
    icon: Sparkles,
  },
  {
    name: 'Beautiful Templates',
    description: 'Choose from professionally designed templates that make your proposals stand out from the competition.',
    icon: FileText,
  },
  {
    name: 'Team Collaboration',
    description: 'Work together with your team in real-time to create and refine proposals collaboratively.',
    icon: Users,
  },
  {
    name: 'Quick Export',
    description: 'Export your proposals as beautiful PDFs with one click, ready to send to clients immediately.',
    icon: Download,
  },
  {
    name: 'Smart Analytics',
    description: 'Track proposal performance and get insights on what works best for your business.',
    icon: Zap,
  },
  {
    name: 'Client Reviews',
    description: 'Get feedback directly from clients with built-in review and approval workflows.',
    icon: Star,
  },
];

const steps = [
  {
    name: 'Input Your Details',
    description: 'Enter your project details, client information, and requirements in our simple form.',
  },
  {
    name: 'AI Generates Content',
    description: 'Our AI analyzes your inputs and creates a professional proposal tailored to your client.',
  },
  {
    name: 'Review & Export',
    description: 'Make any final adjustments and export your proposal as a beautiful PDF.',
  },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Freelance Designer',
    quote: 'PitchPal has completely transformed how I create proposals. What used to take me hours now takes minutes, and my win rate has increased by 40%.',
  },
  {
    name: 'Michael Chen',
    role: 'Agency Owner',
    quote: 'The AI-generated content is incredibly professional and tailored. Our team can now focus on strategy instead of spending time on proposal writing.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Consultant',
    quote: 'I love how easy it is to customize the templates. My proposals look amazing and clients are impressed by the professional presentation.',
  },
];

const pricingPlans = [
  {
    name: 'Free',
    price: 0,
    period: '/month',
    popular: false,
    features: [
      '3 proposals per month',
      'Basic AI content generation',
      'Standard templates',
      'PDF export with watermark',
      'Email support',
    ],
    cta: 'Get Started Free',
  },
  {
    name: 'Pro',
    price: 29,
    period: '/month',
    popular: true,
    features: [
      'Unlimited proposals',
      'Advanced AI content',
      'Premium templates',
      'Clean PDF export',
      'Team collaboration',
      'Priority support',
      'Analytics dashboard',
    ],
    cta: 'Start Free Trial',
  },
];

export default function Home() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const { user, signOut } = useAuth();

  const handleSignIn = () => {
    setAuthModalMode('signin');
    setAuthModalOpen(true);
  };

  const handleSignUp = () => {
    setAuthModalMode('signup');
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900">

      {/* Navigation */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex items-center justify-between p-6 lg:px-8"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-2"
        >
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-purple-600 dark:from-white dark:to-purple-200 bg-clip-text text-transparent">
            PitchPal
          </span>
        </motion.div>
        
        <div className="hidden md:flex items-center space-x-8 text-slate-700 dark:text-white/80">
          <motion.a 
            href="#features" 
            whileHover={{ scale: 1.05 }}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Features
          </motion.a>
          <motion.a 
            href="#pricing" 
            whileHover={{ scale: 1.05 }}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Pricing
          </motion.a>
          <motion.a 
            href="#testimonials" 
            whileHover={{ scale: 1.05 }}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Testimonials
          </motion.a>
          <Link href="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Dashboard
            </motion.button>
          </Link>
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="text-sm text-slate-700 dark:text-white/80">
                  Welcome, {user.displayName || user.email}
                </div>
                <Link href="/create">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-medium"
                  >
                    Create Proposal
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={signOut}
                  className="text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Sign Out
                </motion.button>
              </div>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSignIn}
                  className="flex items-center space-x-2 text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSignUp}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-medium flex items-center space-x-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Get Started</span>
                </motion.button>
              </>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="relative z-10 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl pt-8 pb-24 sm:pt-12 sm:pb-32">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <div className="inline-flex items-center rounded-full bg-purple-100/80 dark:bg-white/10 backdrop-blur-sm px-6 py-2 text-sm text-purple-700 dark:text-white/90 ring-1 ring-purple-200 dark:ring-white/20">
                <Zap className="w-4 h-4 mr-2 text-yellow-500" />
                AI-Powered Proposal Generation
              </div>
            </motion.div>

            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl"
            >
              Create Stunning
              <br />
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
                Proposals in Minutes
              </span>
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 text-lg leading-8 text-slate-600 dark:text-white/80 max-w-2xl mx-auto"
            >
              Transform your business with AI-powered proposal generation. 
              Create professional, compelling proposals that win clients and close deals faster than ever before.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/create">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 shadow-xl"
                >
                  <span>Start Creating</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/5 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg border border-white/20 hover:bg-white/10 transition-all"
              >
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center"
            >
              <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">10k+</div>
                <div className="text-slate-600 dark:text-white/60">Proposals Created</div>
              </div>
              <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">95%</div>
                <div className="text-slate-600 dark:text-white/60">Client Approval Rate</div>
              </div>
              <div className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-sm">
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">5 min</div>
                <div className="text-slate-600 dark:text-white/60">Average Creation Time</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-base font-semibold leading-7 text-purple-600 dark:text-purple-400">Everything you need</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Powerful Features for Modern Proposals
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-white/60">
              From AI-generated content to beautiful templates, we&apos;ve got everything you need to create winning proposals.
            </p>
          </motion.div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.name}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="flex flex-col bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 dark:border-white/10 hover:border-purple-500/50 dark:hover:border-purple-500/50 transition-all duration-300 shadow-sm"
                >
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900 dark:text-white">
                    <feature.icon className="h-5 w-5 flex-none text-purple-500 dark:text-purple-400" aria-hidden="true" />
                    {feature.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600 dark:text-white/60">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 py-24 sm:py-32 bg-slate-100 dark:bg-slate-800/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-base font-semibold leading-7 text-purple-600 dark:text-purple-400">How it works</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Simple 3-Step Process
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-white/60">
              Create professional proposals in minutes with our streamlined process
            </p>
          </motion.div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-6xl">
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
              {steps.map((step, index) => (
                <motion.div
                  key={step.name}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-2xl font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                    {step.name}
                  </h3>
                  <p className="text-slate-600 dark:text-white/60">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative z-10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-base font-semibold leading-7 text-purple-600 dark:text-purple-400">Testimonials</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Loved by thousands of professionals
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-white/60">
              See what our users are saying about PitchPal
            </p>
          </motion.div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 dark:border-white/10 shadow-sm"
                >
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-slate-600 dark:text-white/80 mb-6">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-slate-500 dark:text-white/60">
                      {testimonial.role}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-24 sm:py-32 bg-slate-100 dark:bg-slate-800/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-base font-semibold leading-7 text-purple-600 dark:text-purple-400">Pricing</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Choose the perfect plan for your needs
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-white/60">
              Start free and upgrade when you're ready to scale
            </p>
          </motion.div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className={`relative bg-white/80 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-8 border shadow-sm ${
                    plan.popular 
                      ? 'border-purple-500 ring-2 ring-purple-500/20' 
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </div>
                    </div>
                  )}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      {plan.name}
                    </h3>
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-slate-900 dark:text-white">
                        ${plan.price}
                      </span>
                      <span className="text-slate-500 dark:text-white/60">
                        {plan.period}
                      </span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                          <span className="text-slate-600 dark:text-white/80">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-3 rounded-full font-semibold ${
                        plan.popular
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-600'
                      }`}
                    >
                      {plan.cta}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center bg-gradient-to-r from-purple-100/80 to-pink-100/80 dark:from-purple-500/20 dark:to-pink-500/20 backdrop-blur-sm rounded-3xl p-12 border border-purple-200 dark:border-white/20"
          >
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Ready to transform your proposals?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-white/80">
              Join thousands of professionals who are already creating better proposals faster with PitchPal.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href="/create">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 shadow-xl"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-200/80 dark:bg-white/5 backdrop-blur-sm border-t border-slate-300 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-purple-600 dark:from-white dark:to-purple-200 bg-clip-text text-transparent">
                PitchPal
              </span>
            </div>
            <p className="text-slate-600 dark:text-white/60">
              © 2024 PitchPal. All rights reserved. Built with ❤️ for better proposals.
            </p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
      />
    </div>
  );
}