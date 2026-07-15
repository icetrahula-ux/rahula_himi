import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Send, Sparkles, MessageSquare, ArrowRight, User, Terminal, HelpCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AiConsultantProps {
  isDarkMode: boolean;
}

const QUICK_PROMPTS = [
  { text: "Rev. Rahula ගේ background එක මොකක්ද?", label: "Rev. Rahula's Story" },
  { text: "Spring Boot API එකක් හදලා දෙන්න පුළුවන්ද?", label: "Spring Boot" },
  { text: "E-Commerce App එකක් හදන්න කීයක් යනවද?", label: "Estimate Quote" },
  { text: "Spiritual focus & coding story එක කියන්නකෝ", label: "Inspirational Rise" }
];

export function AiConsultant({ isDarkMode }: AiConsultantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "ආයුබෝවන්! (Hi!) I am Rev. Thalawe Rahula Himi's AI Project Coordinator. I am trained in both English and Sinhala/Singlish! Ask me anything about Rev. Rahula's software skills, educational background at ICBT & iCET, or get an instant engineering estimate for your system design concept.",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini-consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: messages.map(m => ({ role: m.sender, text: m.text }))
        })
      });

      if (!response.ok) {
        throw new Error('Consultant went offline');
      }

      const data = await response.json();
      const aiMsg: ChatMessage = {
        id: `msg-${Date.now()}-ai`,
        sender: 'ai',
        text: data.reply,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e: any) {
      console.error(e);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now()}-error`,
        sender: 'ai',
        text: "මම මේ වෙලාවේ server update එකක ඉන්නෙ. (I'm undergoing a quick backend server update right now). However, Rev. Thalawe Rahula Himi's iCET and ICBT certificates are fully verified, and he is ready to take orders! Please use the Brief Designer or contact him directly on 077 073 9557.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`p-6 rounded-3xl ${isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white/50 border-white/60'} border backdrop-blur-md h-[550px] flex flex-col justify-between`}>
      {/* Consultant Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/10 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-blue-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Rev. Rahula's AI Project Advisor
              </h3>
              <span className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-blue-500/10 text-blue-500 font-bold uppercase tracking-wider">
                Active
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Trained on Spring Boot, Java OOP, & System Design</p>
          </div>
        </div>

        <div className={`text-[10px] font-mono px-2.5 py-1 rounded bg-slate-950/60 text-slate-400 border border-slate-800 flex items-center gap-1.5`}>
          <Terminal className="w-3.5 h-3.5 text-blue-400" />
          <span>v1.2-Flash</span>
        </div>
      </div>

      {/* Message Stream */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 scroll-smooth"
      >
        <AnimatePresence mode="popLayout">
          {messages.map((m) => {
            const isUser = m.sender === 'user';
            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                key={m.id}
                className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shadow ${
                  isUser
                    ? 'bg-slate-700 text-white'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                }`}>
                  {isUser ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                </div>

                {/* Bubble */}
                <div className={`max-w-[80%] rounded-2xl p-3.5 shadow-sm text-xs leading-relaxed ${
                  isUser
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : isDarkMode
                      ? 'bg-slate-950/60 border border-slate-800 text-slate-200 rounded-tl-none'
                      : 'bg-slate-100 border border-slate-200/60 text-slate-800 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-wrap">{m.text}</p>
                </div>
              </motion.div>
            );
          })}

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2.5"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center text-[10px] font-bold">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              </div>
              <div className={`rounded-2xl p-3.5 text-xs text-slate-400 ${isDarkMode ? 'bg-slate-950/40' : 'bg-slate-100'} flex items-center gap-2`}>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-500" />
                <span>AI is compiling system blueprint...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick Prompts Panel */}
      {messages.length === 1 && (
        <div className="pb-3 border-t border-slate-200/10 pt-3 flex-shrink-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1">
            <HelpCircle className="w-3 h-3" /> Quick Inquiries:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(qp.text)}
                className={`px-3 py-1.5 text-[11px] font-semibold rounded-lg transition-all border text-left flex items-center gap-1 hover:scale-[1.02] cursor-pointer ${
                  isDarkMode
                    ? 'bg-slate-950/40 border-slate-800 hover:border-blue-500/50 text-slate-300'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{qp.label}</span>
                <ArrowRight className="w-3 h-3 text-blue-500" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input controls */}
      <div className="pt-3 border-t border-slate-200/10 flex-shrink-0 flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
          placeholder="අහන්න Rev. Rahula ගේ app design එක ගැන... (Ask about app engineering in Sinhala / English)"
          className={`flex-1 px-4 py-3 text-xs rounded-2xl border focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all ${
            isDarkMode
              ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
              : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
          }`}
        />
        <button
          onClick={() => handleSendMessage(inputText)}
          disabled={!inputText.trim() || isLoading}
          className="w-11 h-11 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white flex items-center justify-center transition-all cursor-pointer shadow-md shadow-blue-500/15 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
