import React, { useState } from 'react';
import { ProjectBrief } from '../types';
import { Layers, Send, CheckSquare, Square, RefreshCw, Copy, Check, MessageSquare, DollarSign, Calendar, Clock, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectEstimatorProps {
  isDarkMode: boolean;
  onInquirySubmit: (brief: ProjectBrief) => void;
}

const PROJECT_TYPES = [
  { id: 'landing', label: 'Single Landing Page / Portfolio', basePriceLKR: 55000, desc: 'Eye-catching responsive design with polished micro-interactions.' },
  { id: 'fullstack', label: 'Full-Stack Web Application', basePriceLKR: 180000, desc: 'Client portal, secure login sessions, dynamic databases & dashboards.' },
  { id: 'ecommerce', label: 'E-Commerce Platform', basePriceLKR: 280000, desc: 'Fully-featured shopping cart, order management, secure payment gateway.' },
  { id: 'custom_api', label: 'Custom backend REST API Service', basePriceLKR: 120000, desc: 'Enterprise microservices, databases, custom security layer & Swagger.' }
];

const MODULE_FEATURES = [
  { id: 'auth', label: 'User Authentication & Multi-Role Support', costLKR: 25000 },
  { id: 'payment', label: 'Stripe / Commercial Bank Gateway Integrations', costLKR: 35000 },
  { id: 'analytics', label: 'Admin Panel & Live Visual Charts (D3/Recharts)', costLKR: 30000 },
  { id: 'chat', label: 'Real-time WebSocket Chat / Customer Support', costLKR: 25000 },
  { id: 'notifications', label: 'SMS & Email Automated Notifications', costLKR: 15000 },
  { id: 'pdf', label: 'Automated Invoice / PDF Generator Module', costLKR: 180000 / 10 } // LKR 18,000
];

export function ProjectEstimator({ isDarkMode, onInquirySubmit }: ProjectEstimatorProps) {
  const [projectType, setProjectType] = useState<ProjectBrief['projectType']>('fullstack');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth', 'analytics']);
  const [description, setDescription] = useState<string>('');
  const [timelineWeeks, setTimelineWeeks] = useState<number>(4);
  const [isGenerating, setIsGenerating] = useState(false);
  const [briefResponse, setBriefResponse] = useState<ProjectBrief | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  // Local calculation as fallbacks
  const calculateLocalEstimate = () => {
    const selectedType = PROJECT_TYPES.find(p => p.id === projectType);
    const basePrice = selectedType ? selectedType.basePriceLKR : 100000;
    const featuresCost = selectedFeatures.reduce((sum, fId) => {
      const feat = MODULE_FEATURES.find(f => f.id === fId);
      return sum + (feat ? feat.costLKR : 0);
    }, 0);
    const totalLKR = basePrice + featuresCost;
    return `LKR ${totalLKR.toLocaleString()} (~$${Math.round(totalLKR / 300).toLocaleString()})`;
  };

  const handleToggleFeature = (id: string) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  const handleGenerateBrief = async () => {
    setIsGenerating(true);
    setBriefResponse(null);

    const activeFeatures = selectedFeatures.map(id => {
      const f = MODULE_FEATURES.find(feat => feat.id === id);
      return f ? f.label : id;
    });

    try {
      const response = await fetch('/api/generate-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectType,
          features: activeFeatures,
          description,
          timelineWeeks
        })
      });

      if (!response.ok) {
        throw new Error('Failed to communicate with brief builder');
      }

      const data = await response.json();
      setBriefResponse({
        projectType,
        features: activeFeatures,
        description,
        timelineWeeks,
        architecture: data.architecture,
        estimatedCost: data.estimatedCost,
        recommendedFeatures: data.recommendedFeatures,
        summary: data.summary
      });
    } catch (e) {
      console.error(e);
      // Fallback
      setBriefResponse({
        projectType,
        features: activeFeatures,
        description,
        timelineWeeks,
        architecture: "React SPA + Vite with Tailwind CSS (iOS Theme). Secure backend powered by Node.js Express & PostgreSQL or MySQL server.",
        estimatedCost: calculateLocalEstimate(),
        recommendedFeatures: activeFeatures.length > 0 ? activeFeatures : ["Responsive Layout", "Modular components"],
        summary: "Custom software system built to high modularity standards by Rev. Thalawe Rahula Himi."
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyBrief = () => {
    if (!briefResponse) return;
    const text = `
========= PROJECT INQUIRY BRIEF =========
Type: ${briefResponse.projectType.toUpperCase()}
Timeline Target: ${briefResponse.timelineWeeks} Weeks
Cost Estimate: ${briefResponse.estimatedCost}
Architecture Recommendation: ${briefResponse.architecture}

Core Requirements:
${briefResponse.description || "Custom tailored software solution."}

Selected Modular Features:
${briefResponse.features.map(f => `- ${f}`).join('\n')}

Executive Summary:
${briefResponse.summary}
=========================================
`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleLaunchWhatsApp = () => {
    if (!briefResponse) return;
    const text = `Hi Rev. Rahula, I am interested in building a ${briefResponse.projectType} app.
Estimated Cost: ${briefResponse.estimatedCost}
Timeline: ${briefResponse.timelineWeeks} weeks.
My requirement: ${briefResponse.description || "Custom tailored app."}
Please review this brief!`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/94770739557?text=${encoded}`, '_blank');
  };

  const handleInquirySubmit = () => {
    if (!clientName || !clientEmail) {
      alert("Name and Email are required to submit an inquiry!");
      return;
    }
    const currentBrief = briefResponse || {
      projectType,
      features: selectedFeatures.map(id => MODULE_FEATURES.find(f => f.id === id)?.label || id),
      description,
      timelineWeeks,
      estimatedCost: calculateLocalEstimate()
    };

    onInquirySubmit({
      ...currentBrief,
      architecture: currentBrief.architecture || "Pending developer review",
      recommendedFeatures: currentBrief.recommendedFeatures || currentBrief.features,
      summary: currentBrief.summary || `Custom inquiry from ${clientName}`
    });

    // Reset fields
    setShowInquiryModal(false);
    setClientName('');
    setClientEmail('');
    setClientPhone('');
  };

  return (
    <div className={`p-6 rounded-3xl ${isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white/50 border-white/60'} border backdrop-blur-md`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="px-2.5 py-0.5 text-xs font-semibold tracking-wider rounded-full bg-blue-500/15 text-blue-500 inline-flex items-center gap-1 uppercase">
            <Sparkles className="w-3 h-3 fill-current" /> Interactive Estimator
          </span>
          <h2 className={`text-xl font-bold tracking-tight mt-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Glassmorphic Project Brief Designer
          </h2>
          <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>
            Configure your required modules, estimate standard pricing, and generate a dynamic AI brief in seconds.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Configuration Left (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Project Type Grid */}
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              1. Project Scope & Blueprint
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PROJECT_TYPES.map(p => (
                <button
                  key={p.id}
                  onClick={() => setProjectType(p.id as any)}
                  className={`p-3 text-left rounded-2xl transition-all duration-300 border text-xs flex flex-col justify-between ${
                    projectType === p.id
                      ? isDarkMode
                        ? 'bg-blue-500/10 border-blue-500 text-white shadow-md'
                        : 'bg-blue-50 border-blue-500 text-slate-900 shadow-md'
                      : isDarkMode
                        ? 'bg-slate-950/20 hover:bg-slate-950/40 border-slate-800 text-slate-300'
                        : 'bg-white/40 hover:bg-white border-slate-200/50 text-slate-700'
                  }`}
                >
                  <span className="font-bold text-sm mb-1">{p.label}</span>
                  <span className={`leading-snug ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {p.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Module Additions (Features) */}
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              2. Custom Modular Features
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MODULE_FEATURES.map(f => {
                const isSelected = selectedFeatures.includes(f.id);
                return (
                  <button
                    key={f.id}
                    onClick={() => handleToggleFeature(f.id)}
                    className={`flex items-center gap-3 p-3 text-left rounded-xl transition-all duration-300 border text-xs ${
                      isSelected
                        ? isDarkMode
                          ? 'bg-emerald-500/10 border-emerald-500/50 text-white shadow-sm'
                          : 'bg-emerald-50 border-emerald-500/50 text-slate-900 shadow-sm'
                        : isDarkMode
                          ? 'bg-slate-950/20 hover:bg-slate-950/45 border-slate-800/80 text-slate-400'
                          : 'bg-white/40 hover:bg-white/80 border-slate-200/50 text-slate-600'
                    }`}
                  >
                    <div>
                      {isSelected ? (
                        <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold leading-tight">{f.label}</p>
                      <p className={`text-[10px] mt-0.5 font-mono ${isDarkMode ? 'text-emerald-400/80' : 'text-emerald-600'}`}>
                        +LKR {f.costLKR.toLocaleString()}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slider & Description */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className={`block text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  3. Timeline Target
                </label>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${isDarkMode ? 'bg-slate-950 text-blue-400' : 'bg-slate-100 text-blue-600'}`}>
                  {timelineWeeks} Weeks
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="12"
                value={timelineWeeks}
                onChange={(e) => setTimelineWeeks(parseInt(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer h-1.5 rounded-lg bg-slate-200 dark:bg-slate-800"
              />
              <div className="flex justify-between text-[10px] text-slate-400 px-1 mt-1">
                <span>1 Week (Urgent)</span>
                <span>12 Weeks (Flexible)</span>
              </div>
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                4. Custom Project Details
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="E.g., I need a CRM app to manage students with automated receipt scanning..."
                className={`w-full p-2.5 text-xs rounded-xl border h-[68px] focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all ${
                  isDarkMode
                    ? 'bg-slate-950/60 border-slate-800 text-white placeholder-slate-500'
                    : 'bg-white/60 border-slate-200 text-slate-800 placeholder-slate-400'
                }`}
              />
            </div>
          </div>

          <button
            onClick={handleGenerateBrief}
            disabled={isGenerating}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm tracking-wide text-white transition-all duration-300 shadow-lg shadow-blue-500/10 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 cursor-pointer ${
              isGenerating ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Drafting Architect Blueprint with AI...
              </>
            ) : (
              <>
                <Sparkles className="w-4.5 h-4.5" /> Analyze Scope & Generate AI Brief
              </>
            )}
          </button>
        </div>

        {/* Dynamic AI Output Right (5 cols) */}
        <div className="lg:col-span-5">
          <div className={`p-5 rounded-2xl h-full flex flex-col justify-between border relative overflow-hidden ${
            isDarkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <AnimatePresence mode="wait">
              {briefResponse ? (
                <motion.div
                  key="output"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {/* Result Header */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-slate-400">
                        Rev. Rahula's Solution Design
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold">
                        Calculated
                      </span>
                    </div>
                    <h3 className={`text-base font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Architecture Proposal
                    </h3>
                  </div>

                  {/* Architecture spec */}
                  <div className={`p-3 rounded-xl text-xs leading-relaxed ${isDarkMode ? 'bg-slate-950/60' : 'bg-white'}`}>
                    <p className={`font-semibold mb-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                      Recommended Stack:
                    </p>
                    <p className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>
                      {briefResponse.architecture}
                    </p>
                  </div>

                  {/* Dynamic cost list */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-slate-950/60' : 'bg-white'}`}>
                      <div className="flex items-center gap-1 text-slate-400 mb-0.5">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span className="text-[10px] uppercase font-bold tracking-wider">Est. Budget</span>
                      </div>
                      <p className={`font-mono font-bold text-sm leading-tight ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        {briefResponse.estimatedCost}
                      </p>
                    </div>

                    <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-slate-950/60' : 'bg-white'}`}>
                      <div className="flex items-center gap-1 text-slate-400 mb-0.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="text-[10px] uppercase font-bold tracking-wider">Duration</span>
                      </div>
                      <p className={`font-mono font-bold text-sm leading-tight ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                        {briefResponse.timelineWeeks} Weeks
                      </p>
                    </div>
                  </div>

                  {/* Rec Features */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Engineering Scope Included
                    </span>
                    <ul className="mt-1.5 space-y-1.5 pl-1">
                      {briefResponse.recommendedFeatures?.slice(0, 4).map((f, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[11px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1 flex-shrink-0" />
                          <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Copy, WhatsApp, Inquiry Controls */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/10">
                    <button
                      onClick={handleCopyBrief}
                      className={`py-2 px-2.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        isCopied
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500'
                          : isDarkMode
                            ? 'bg-slate-950/60 hover:bg-slate-950 border-slate-800 text-slate-300'
                            : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy Specs
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleLaunchWhatsApp}
                      className="py-2 px-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                    </button>

                    <button
                      onClick={() => setShowInquiryModal(true)}
                      className="col-span-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" /> Place Order Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-10 my-auto"
                >
                  <div className={`p-4 rounded-2xl mb-4 ${isDarkMode ? 'bg-slate-950/40' : 'bg-slate-100'}`}>
                    <Layers className="w-8 h-8 text-blue-500" />
                  </div>
                  <h4 className={`text-sm font-bold ${isDarkMode ? 'text-slate-300' : 'text-slate-800'}`}>
                    Estimator Config Status
                  </h4>
                  <p className="text-xs text-slate-400 max-w-[200px] mt-1.5 leading-normal">
                    Select scope, adjust modules, and hit "Analyze Scope" to visualize your tech architecture and estimated cost!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Place Inquiry Modal */}
      {showInquiryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full max-w-md p-6 rounded-3xl border shadow-2xl ${
              isDarkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold tracking-tight">Place Order Inquiry</h3>
                <p className="text-xs text-slate-400 mt-0.5">Let's book this spec on Rev. Rahula's active Live Board.</p>
              </div>
              <button
                onClick={() => setShowInquiryModal(false)}
                className="text-slate-400 hover:text-slate-200 text-sm font-semibold p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider mb-1 text-slate-400">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="E.g., Frank Cronemberg"
                  className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all ${
                    isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider mb-1 text-slate-400">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="e.g. frank@example.com"
                  className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all ${
                    isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider mb-1 text-slate-400">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="E.g., +94 77 123 4567"
                  className={`w-full p-2.5 text-xs rounded-xl border focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all ${
                    isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  onClick={() => setShowInquiryModal(false)}
                  className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold ${
                    isDarkMode ? 'border-slate-800 hover:bg-slate-800 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleInquirySubmit}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
                >
                  Book Workspace Ticket
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
