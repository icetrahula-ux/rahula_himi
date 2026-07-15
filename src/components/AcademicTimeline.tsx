import React, { useState } from 'react';
import { Award, BookOpen, ChevronRight, CheckCircle2, Star, AlertTriangle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CertificationLevel } from '../types';

const EDUCATION_DATA: CertificationLevel[] = [
  {
    level: "Phase 1",
    title: "G.C.E. Ordinary Level Examination",
    duration: "The Pivot Point",
    institute: "School Education",
    desc: "Every great story starts with an unexpected obstacle. Failing the O/Ls wasn't the end—it was the spark that ignited a journey of pure resilience and a self-driven pursuit of computer engineering excellence.",
    modules: [
      { id: "ol-1", title: "Resilience & Mindset Turnaround", requirement: "PASS" },
      { id: "ol-2", title: "Self-Taught Computer Science Basics", requirement: "PASS" }
    ]
  },
  {
    level: "Phase 2",
    title: "International Diploma in ICT",
    duration: "6 Months",
    institute: "ICBT Campus",
    desc: "Constructed the fundamental bedrock of digital systems, coding syntax, logic design, and web technologies.",
    modules: [
      { id: "icbt-1", title: "Module 1 - End-user Applications", requirement: "PASS", topics: ["Office productivity suites", "Document engineering", "Data structuring basics"] },
      { id: "icbt-2", title: "Module 2 - Computer systems", requirement: "PASS", topics: ["Computer architecture", "Operating Systems", "Networking foundations"] },
      { id: "icbt-3", title: "Module 3 - Internet and Web Development", requirement: "PASS", topics: ["HTML5", "CSS3 basics", "Static layout design"] },
      { id: "icbt-4", title: "Module 4 - Graphic Designing", requirement: "PASS", topics: ["UI aesthetics", "Vector elements", "Layout design and spacing"] },
      { id: "icbt-5", title: "Module 5 - Programming Techniques using Python", requirement: "PASS", topics: ["Algorithm logic", "Python variables & lists", "Iterative programming"] },
      { id: "icbt-6", title: "Module 6 - Computational Mathematics", requirement: "PASS", topics: ["Logic gates", "Boolean algebra", "Probability and matrices"] }
    ]
  },
  {
    level: "Phase 3",
    title: "iCET Certified Master (iCM) Program",
    duration: "8 Months",
    institute: "Institute of Computer Engineering Technology",
    desc: "An elite, TVEC-registered (Reg: P03/0177) software engineering master's program founded by Dr. Niroth Samarawickrama. Rigorous, hands-on development encompassing advanced Spring Boot, Java OOP, Relational Databases, and enterprise system designs.",
    modules: [
      { id: "icm-1", title: "Programming Fundamentals", requirement: "PASS", topics: ["Compiler & Interpreter principles", "Java primitive types", "Control flows and methods"] },
      { id: "icm-2", title: "Business Process Management", requirement: "PASS", topics: ["Process mapping", "System modeling", "Workflow automation"] },
      { id: "icm-3", title: "Database Management System & ER Design", requirement: "PASS", topics: ["SQL Queries", "MySQL relational schemas", "ER diagrams & normalization"] },
      { id: "icm-4", title: "Object-Oriented Programming (OOP)", requirement: "PASS", topics: ["Encapsulation", "Inheritance", "Polymorphism & Abstraction"] },
      { id: "icm-5", title: "Data Structures and Algorithms", requirement: "PASS", topics: ["Sorting & searching", "Trees, graphs, and hash maps", "Big-O space & time complexity"] },
      { id: "icm-6", title: "Internet Technologies", requirement: "PASS", topics: ["Responsive web designing", "Tailwind CSS & media queries", "APIs & JavaScript Fetch"] },
      { id: "icm-7", title: "Software Engineering Principles", requirement: "PASS", topics: ["SDLC lifecycles", "Agile methodologies", "Requirement elicitation"] },
      { id: "icm-8", title: "Object-Oriented Analysis and Design", requirement: "PASS", topics: ["UML use case diagrams", "Class & sequence diagrams", "Design principles"] },
      { id: "icm-9", title: "UI/UX Engineering", requirement: "PASS", topics: ["Wireframing & Prototyping", "iOS-style Apple aesthetics", "User-centric design guidelines"] },
      { id: "icm-10", title: "Advanced API Development", requirement: "PASS", topics: ["RESTful API architecture", "Spring Boot", "Spring Data JPA & Dependency Injection"] },
      { id: "icm-11", title: "Advanced Data Management Systems", requirement: "PASS", topics: ["NoSQL DB integration", "Cache strategies", "Query optimization"] },
      { id: "icm-12", title: "Rapid Application Development", requirement: "PASS", topics: ["Low-code rapid workflows", "MVC models", "Vite/React build configurations"] },
      { id: "icm-13", title: "Software Development Project", requirement: "PASS", topics: ["Full stack application lifecycle", "Git collaboration", "Cloud deployment"] },
      { id: "icm-14", title: "Enterprise Application Development I", requirement: "PASS", topics: ["Enterprise security layers", "Microservices architecture basics", "Distributed scaling"] }
    ]
  }
];

export function AcademicTimeline({ isDarkMode }: { isDarkMode: boolean }) {
  const [activeTab, setActiveTab] = useState<number>(2); // Default to iCET Master
  const [expandedModule, setExpandedModule] = useState<string | null>(null);

  const activeLevel = EDUCATION_DATA[activeTab];

  return (
    <div className={`p-6 rounded-3xl ${isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white/50 border-white/60'} border backdrop-blur-md`}>
      {/* Timeline Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-xs font-semibold tracking-wider rounded-full bg-emerald-500/15 text-emerald-500 flex items-center gap-1 uppercase">
              <Star className="w-3 h-3 fill-current" /> Certified Path
            </span>
          </div>
          <h2 className={`text-2xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Education & Academy Pathway
          </h2>
          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mt-1`}>
            Explore modules, core curriculum, and how Rev. Rahula built enterprise software engineering expertise.
          </p>
        </div>

        {/* Phase Selectors */}
        <div className={`flex p-1.5 rounded-2xl ${isDarkMode ? 'bg-slate-950/60' : 'bg-slate-200/50'} backdrop-blur-sm self-start md:self-center`}>
          {EDUCATION_DATA.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveTab(idx);
                setExpandedModule(null);
              }}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all duration-300 ${
                activeTab === idx
                  ? isDarkMode
                    ? 'bg-slate-800 text-white shadow-md'
                    : 'bg-white text-slate-900 shadow-md'
                  : 'text-slate-400 hover:text-slate-500'
              }`}
            >
              {item.level}
            </button>
          ))}
        </div>
      </div>

      {/* Main Panel layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Certificate Card Detail (Left 5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className={`p-5 rounded-2xl ${isDarkMode ? 'bg-slate-950/40' : 'bg-slate-100/60'} h-full flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-500/10 text-blue-600'}`}>
                  {activeTab === 0 ? <AlertTriangle className="w-6 h-6" /> : <Award className="w-6 h-6" />}
                </div>
                <span className={`text-xs font-mono px-3 py-1 rounded-full ${isDarkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-200/60 text-slate-600'}`}>
                  {activeLevel.duration}
                </span>
              </div>

              <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'} leading-tight`}>
                {activeLevel.title}
              </h3>
              <p className={`text-xs font-semibold tracking-wide uppercase mt-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                {activeLevel.institute}
              </p>

              {activeTab === 2 && (
                <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 text-xs font-medium border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> TVEC Registered (P03/0177)
                </div>
              )}

              <p className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'} mt-4 leading-relaxed`}>
                {activeLevel.desc}
              </p>
            </div>

            {/* Quick Context Highlights */}
            <div className="mt-6 pt-4 border-t border-slate-200/10">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-slate-900">
                    S
                  </div>
                  <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-slate-900">
                    I
                  </div>
                </div>
                <div className="text-xs">
                  <p className={`font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {activeTab === 0 ? "A turning point story" : activeTab === 1 ? "6 Essential Subjects Completed" : "14 Professional Mandatory Modules"}
                  </p>
                  <p className="text-slate-400">Status: All modules Passed successfully</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modules Grid (Right 7 cols) */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className={`text-xs font-bold tracking-wider uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Curriculum Modules
            </span>
            <span className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Click modules to expand topics
            </span>
          </div>

          <div className="max-h-[380px] overflow-y-auto pr-1 space-y-2.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                {activeLevel.modules.map((mod) => {
                  const isExpanded = expandedModule === mod.id;
                  return (
                    <div
                      key={mod.id}
                      onClick={() => setExpandedModule(isExpanded ? null : mod.id)}
                      className={`group cursor-pointer p-3.5 rounded-xl transition-all duration-300 border ${
                        isExpanded
                          ? isDarkMode
                            ? 'bg-slate-950/60 border-blue-500/50 shadow-lg'
                            : 'bg-white border-blue-500/40 shadow-md'
                          : isDarkMode
                            ? 'bg-slate-950/20 hover:bg-slate-950/45 border-slate-800'
                            : 'bg-white/40 hover:bg-white/80 border-slate-200/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${
                            isDarkMode ? 'text-emerald-400' : 'text-emerald-600'
                          }`} />
                          <span className={`text-sm font-semibold tracking-tight transition-colors ${
                            isExpanded
                              ? isDarkMode
                                ? 'text-blue-400'
                                : 'text-blue-600'
                              : isDarkMode
                                ? 'text-slate-200 group-hover:text-white'
                                : 'text-slate-800 group-hover:text-slate-900'
                          }`}>
                            {mod.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
                            {mod.requirement}
                          </span>
                          <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                            isExpanded ? 'rotate-90 text-blue-400' : ''
                          }`} />
                        </div>
                      </div>

                      {/* Expanded Topics drawer */}
                      {isExpanded && mod.topics && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-3 pl-8 pt-2.5 border-t border-slate-100/15 overflow-hidden"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <p className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            Topics covered:
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                            {mod.topics.map((topic, tIdx) => (
                              <div key={tIdx} className="flex items-center gap-1.5">
                                <span className="w-1 h-1 rounded-full bg-blue-500 flex-shrink-0" />
                                <span className={`text-xs ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                                  {topic}
                                </span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
