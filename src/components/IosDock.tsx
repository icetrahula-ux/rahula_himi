import React from 'react';
import { Home, Award, Layers, Trello, MessageSquareCode } from 'lucide-react';
import { motion } from 'motion/react';

interface IosDockProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
}

export function IosDock({ activeTab, setActiveTab, isDarkMode }: IosDockProps) {
  const dockItems = [
    { id: 'home', label: 'My Story', icon: <Home className="w-5 h-5" /> },
    { id: 'academy', label: 'iCET Academy', icon: <Award className="w-5 h-5" /> },
    { id: 'estimator', label: 'Brief Designer', icon: <Layers className="w-5 h-5" /> },
    { id: 'board', label: 'Order Board', icon: <Trello className="w-5 h-5" /> },
    { id: 'advisor', label: 'AI Advisor', icon: <MessageSquareCode className="w-5 h-5" /> },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-5 py-3 rounded-3xl border backdrop-blur-2xl glassmorphism-ios transition-all duration-300 max-w-[95%] md:max-w-max shadow-2xl flex items-center justify-center gap-4">
      {dockItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className="group relative flex flex-col items-center justify-center cursor-pointer"
          >
            {/* Tooltip */}
            <div className={`absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none px-2 py-1 rounded-lg text-[10px] font-bold shadow-md ${
              isDarkMode ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-slate-800 border border-slate-200'
            }`}>
              {item.label}
            </div>

            {/* Icon Bubble */}
            <div className={`relative w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-115 active:scale-95 ${
              isActive
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : isDarkMode
                  ? 'bg-slate-950/40 hover:bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                  : 'bg-white/60 hover:bg-white border border-slate-200 text-slate-600 hover:text-slate-800'
            }`}>
              {item.icon}

              {/* Status active indicator (dot) */}
              {isActive && (
                <span className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shadow shadow-blue-500/30" />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
