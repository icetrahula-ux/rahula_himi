import React, { useState, useEffect } from 'react';
import { IosDock } from './components/IosDock';
import { AcademicTimeline } from './components/AcademicTimeline';
import { ProjectEstimator } from './components/ProjectEstimator';
import { OrderBoard } from './components/OrderBoard';
import { AiConsultant } from './components/AiConsultant';
import { ProjectBrief, Inquiry, ServiceItem } from './types';
import { 
  Award, BookOpen, Layers, Laptop, Database, Globe, PhoneCall, 
  ExternalLink, Moon, Sun, Monitor, Clock, Wifi, Battery, Sparkles,
  ArrowUpRight, Heart, Star, CheckCircle, Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Seed initial mock inquiries showing Sithum's operational volume
const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: "inq-101",
    clientName: "Dinethi Perera",
    clientEmail: "dinethi@ceylonbuilders.lk",
    projectBrief: {
      projectType: "fullstack",
      features: ["User Authentication", "Admin Panel", "PDF Invoice Generator"],
      description: "Construction materials ERP portal with multi-role staff access, automated inventory metrics, and billing invoice generations.",
      timelineWeeks: 4
    },
    status: "In Progress",
    submittedAt: "2026-07-10T14:30:00Z"
  },
  {
    id: "inq-102",
    clientName: "Frank Cronemberg",
    clientEmail: "frank.c@techventure.com",
    projectBrief: {
      projectType: "custom_api",
      features: ["User Authentication", "Notifications"],
      description: "Secure Spring Boot microservice orchestrator connecting student enrollment registers to TVEC standard APIs.",
      timelineWeeks: 3
    },
    status: "Quality Assurance",
    submittedAt: "2026-07-12T09:15:00Z"
  },
  {
    id: "inq-103",
    clientName: "Blue Lotus 360",
    clientEmail: "hr@bluelotus360.com",
    projectBrief: {
      projectType: "landing",
      features: ["Analytics"],
      description: "Ultra-fast Next-Gen marketing site with custom WebGL canvas components and glassmorphic dashboards.",
      timelineWeeks: 1
    },
    status: "Completed",
    submittedAt: "2026-07-08T11:00:00Z"
  },
  {
    id: "inq-104",
    clientName: "Amara Jayasekara",
    clientEmail: "amara@spiceceylon.com",
    projectBrief: {
      projectType: "ecommerce",
      features: ["User Authentication", "Payment Gateway", "Notifications"],
      description: "Organic cinnamon direct trade platform with full cart logistics, card payments, and automated SMS alerts.",
      timelineWeeks: 5
    },
    status: "Planning",
    submittedAt: "2026-07-14T16:45:00Z"
  }
];

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 's-1',
    title: 'Enterprise Java / Spring Boot APIs',
    description: 'High-speed backend microservices, JWT security layers, Hibernate/JPA DB optimization, and robust REST architectures built according to iCET Master guidelines.',
    icon: 'Database',
    badge: 'Enterprise Backend',
    pricing: 'Starting LKR 100,000 (~$330)',
    techs: ['Spring Boot', 'Java SE/EE', 'PostgreSQL', 'Swagger']
  },
  {
    id: 's-2',
    title: 'iOS-Style Responsive Web Apps',
    description: 'Breathtaking single-page React applications utilizing glassmorphism, fluid interactive gestures, Tailwind CSS layout precision, and optimal mobile rendering.',
    icon: 'Laptop',
    badge: 'Client Frontend',
    pricing: 'Starting LKR 60,000 (~$200)',
    techs: ['React', 'Vite', 'Tailwind CSS', 'Motion']
  },
  {
    id: 's-3',
    title: 'Full-Stack Business Solutions',
    description: 'Complete secure platforms featuring multi-user roles, clean database schemas (MySQL/Firestore), live analytics charts (Recharts), and automated PDF/invoice systems.',
    icon: 'Globe',
    badge: 'End-to-End',
    pricing: 'Starting LKR 180,000 (~$600)',
    techs: ['Express.js', 'MySQL', 'React', 'Node.js']
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [inquiries, setInquiries] = useState<Inquiry[]>(INITIAL_INQUIRIES);

  // Live clock simulation
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleInquirySubmit = (brief: ProjectBrief) => {
    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      clientName: "Recent Client Inquirer",
      clientEmail: "active.client@workflow.io",
      projectBrief: brief,
      status: "Received",
      submittedAt: new Date().toISOString()
    };
    setInquiries(prev => [newInquiry, ...prev]);
    setActiveTab('board'); // Redirect to board to watch ticket booking!
  };

  const formattedTime = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`min-h-screen transition-colors duration-500 overflow-x-hidden ${
      isDarkMode ? 'dark-mesh-gradient text-slate-100' : 'mesh-gradient text-slate-800'
    } pb-28 font-sans`}>
      
      {/* Top iOS Status Bar */}
      <div className={`fixed top-0 left-0 right-0 z-50 px-4 py-1.5 flex justify-between items-center text-[11px] font-semibold tracking-wide backdrop-blur-md border-b ${
        isDarkMode ? 'bg-slate-950/40 border-slate-900 text-slate-300' : 'bg-white/40 border-slate-100 text-slate-700'
      }`}>
        <div className="flex items-center gap-1">
          <span className="font-mono">{formattedTime}</span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Sri Lanka</span>
        </div>

        <div className="flex items-center gap-1">
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${isDarkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-600'}`}>
            Dev Terminal: active.rahula
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
          {/* Quick theme control */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-1 rounded-lg hover:scale-105 transition-all cursor-pointer"
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-blue-600" />}
          </button>
        </div>
      </div>

      {/* Main Workspace Frame */}
      <main className="max-w-6xl mx-auto px-4 pt-12 md:pt-16">
        
        {/* iOS-Style Control Widget Panel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-8">
          
          {/* Grid Left: Developer Bio Card (8 cols) */}
          <div className={`md:col-span-8 p-6 rounded-3xl ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white/50 border-white/60'
          } border backdrop-blur-md flex flex-col justify-between overflow-hidden relative`}>
            
            {/* Ambient glows inside card */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full filter blur-xl" />
            
            <div className="relative">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/15">
                    TR
                  </div>
                  <div>
                    <h1 className={`text-xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      Rev. Thalawe Rahula Himi
                    </h1>
                    <p className={`text-xs font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                      iCET Certified Software Engineer & Full-Stack Architect
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 self-start sm:self-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-emerald-500">Available for Freelance Projects</span>
                </div>
              </div>

              {/* Spiritual discipline to Certified Master Story */}
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">🔥</span>
                  <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    <strong>Path of Spiritual Focus:</strong> Guided by deep spiritual discipline and a profound passion for computer science, I turned all educational challenges into stepping stones. Today, I combine absolute mindfulness with enterprise code.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">🎓</span>
                  <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    Today, I am a certified graduate of the prestigious <strong>iCET Certified Master Program (Software Engineering)</strong> and hold an <strong>International Diploma in ICT (ICBT Campus)</strong>. I engineer highly optimized, resilient digital ecosystems from scratch.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Contact & Action Buttons */}
            <div className="mt-6 pt-4 border-t border-slate-200/10 flex flex-wrap gap-2.5">
              <button 
                onClick={() => setActiveTab('estimator')}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md cursor-pointer flex items-center gap-1.5"
              >
                Launch Brief Designer <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => setActiveTab('advisor')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all border cursor-pointer ${
                  isDarkMode ? 'border-slate-800 hover:bg-slate-800/60 text-slate-200' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                Consult AI Assistant
              </button>
              <a 
                href="mailto:sithuvilidehena207@gmail.com"
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all border flex items-center gap-1.5 ${
                  isDarkMode ? 'border-slate-800 hover:bg-slate-800/60 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-600'
                }`}
              >
                Email Rev. Rahula
              </a>
              <a 
                href="tel:0770739557"
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all border flex items-center gap-1.5 ${
                  isDarkMode ? 'border-slate-800 hover:bg-slate-800/60 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-600'
                }`}
              >
                Call: 077 073 9557
              </a>
            </div>
          </div>

          {/* Grid Right: Key Academic Cert & Stats Widget (4 cols) */}
          <div className="md:col-span-4 flex flex-col gap-4">
            
            {/* Widget 1: iCET Core Metric Widget */}
            <div className={`p-4 rounded-3xl h-1/2 flex flex-col justify-between overflow-hidden relative border ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white/50 border-white/60'
            }`}>
              <div className="absolute top-0 right-0 p-3 text-slate-500/25">
                <Award className="w-16 h-16" />
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-widest font-bold uppercase text-slate-400 block mb-1">
                  Verified Academic Body
                </span>
                <h3 className={`text-sm font-bold leading-tight ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                  iCET (Institute of Computer Engineering Technology)
                </h3>
                <p className="text-[11px] text-blue-500 font-semibold mt-0.5">TVEC Reg: P03/0177</p>
              </div>

              <div className="mt-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-extrabold text-blue-500">15000+</span>
                  <span className="text-[10px] text-slate-400">Students Trained</span>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[10px] text-slate-400">21+ Years Academic Leadership</span>
                </div>
              </div>
            </div>

            {/* Widget 2: ICBT Campus Widget */}
            <div className={`p-4 rounded-3xl h-1/2 flex flex-col justify-between overflow-hidden relative border ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white/50 border-white/60'
            }`}>
              <div className="absolute top-0 right-0 p-3 text-slate-500/25">
                <BookOpen className="w-16 h-16" />
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-widest font-bold uppercase text-slate-400 block mb-1">
                  International Standard
                </span>
                <h3 className={`text-sm font-bold leading-tight ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                  ICBT Campus Diploma
                </h3>
                <p className="text-[11px] text-indigo-500 font-semibold mt-0.5">6 Months Foundation Bedrock</p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-[10px] text-slate-400">Complete curriculum coverage</span>
                </div>
                <button 
                  onClick={() => setActiveTab('academy')}
                  className="text-[10px] text-indigo-500 hover:underline font-bold flex items-center"
                >
                  View subjects →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tab content area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* TAB: HOME */}
            {activeTab === 'home' && (
              <div className="space-y-6">
                
                {/* Services Grid Title */}
                <div>
                  <h2 className={`text-lg font-bold tracking-tight mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    My Core Engineering Services
                  </h2>
                  <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    These are the verified technical tasks I can deliver with highest modular standards.
                  </p>
                </div>

                {/* Services Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SERVICES_DATA.map((service) => (
                    <div 
                      key={service.id}
                      className={`p-5 rounded-2xl border flex flex-col justify-between ${
                        isDarkMode ? 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700' : 'bg-white/40 border-slate-200 hover:bg-white'
                      } transition-all duration-300`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'
                          }`}>
                            {service.badge}
                          </span>
                          <span className={`text-[10px] font-bold font-mono ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                            {service.pricing}
                          </span>
                        </div>

                        <h3 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'} mb-1.5`}>
                          {service.title}
                        </h3>
                        <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mb-4`}>
                          {service.description}
                        </p>
                      </div>

                      {/* Tech stack badges inside card */}
                      <div className="pt-3 border-t border-slate-200/10 flex flex-wrap gap-1.5">
                        {service.techs.map((tech, idx) => (
                          <span 
                            key={idx}
                            className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded ${
                              isDarkMode ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Overcomer's timeline summary block */}
                <div className={`p-6 rounded-3xl border flex flex-col md:flex-row items-center justify-between gap-6 ${
                  isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white/40 border-slate-200'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-500 text-xl flex-shrink-0 animate-bounce">
                      🚀
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Looking to start a new project or build an application?
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Create a modular engineering brief instantly with our AI planner or speak with Rev. Rahula directly.
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveTab('estimator')}
                    className="px-5 py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-md transition-all whitespace-nowrap cursor-pointer"
                  >
                    Configure Custom Brief
                  </button>
                </div>
              </div>
            )}

            {/* TAB: ACADEMY */}
            {activeTab === 'academy' && (
              <AcademicTimeline isDarkMode={isDarkMode} />
            )}

            {/* TAB: ESTIMATOR */}
            {activeTab === 'estimator' && (
              <ProjectEstimator isDarkMode={isDarkMode} onInquirySubmit={handleInquirySubmit} />
            )}

            {/* TAB: BOARD */}
            {activeTab === 'board' && (
              <OrderBoard isDarkMode={isDarkMode} inquiries={inquiries} />
            )}

            {/* TAB: ADVISOR */}
            {activeTab === 'advisor' && (
              <AiConsultant isDarkMode={isDarkMode} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent floating iOS Launcher Dock */}
      <IosDock activeTab={activeTab} setActiveTab={setActiveTab} isDarkMode={isDarkMode} />
    </div>
  );
}
