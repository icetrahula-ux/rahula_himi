import React from 'react';
import { Inquiry } from '../types';
import { CheckCircle2, Clock, PlayCircle, Eye, ClipboardList, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

interface OrderBoardProps {
  isDarkMode: boolean;
  inquiries: Inquiry[];
}

export function OrderBoard({ isDarkMode, inquiries }: OrderBoardProps) {
  // Group inquiries by state
  const statuses: Inquiry['status'][] = ['Received', 'Planning', 'In Progress', 'Quality Assurance', 'Completed'];

  const getStatusColor = (status: Inquiry['status']) => {
    switch (status) {
      case 'Received': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'Planning': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'In Progress': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Quality Assurance': return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20';
      case 'Completed': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    }
  };

  const getStatusIcon = (status: Inquiry['status']) => {
    switch (status) {
      case 'Received': return <ClipboardList className="w-4 h-4" />;
      case 'Planning': return <Clock className="w-4 h-4 animate-pulse" />;
      case 'In Progress': return <PlayCircle className="w-4 h-4" />;
      case 'Quality Assurance': return <Eye className="w-4 h-4" />;
      case 'Completed': return <CheckCircle2 className="w-4 h-4" />;
    }
  };

  return (
    <div className={`p-6 rounded-3xl ${isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white/50 border-white/60'} border backdrop-blur-md`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="px-2.5 py-0.5 text-xs font-semibold tracking-wider rounded-full bg-indigo-500/15 text-indigo-500 inline-flex items-center gap-1 uppercase">
            <TrendingUp className="w-3 h-3" /> Live Operations
          </span>
          <h2 className={`text-xl font-bold tracking-tight mt-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Workspace Kanban & Delivery Tracker
          </h2>
          <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>
            Track active development tickets, architectural designs, and real-time project statuses inside Rev. Rahula's developer terminal.
          </p>
        </div>

        {/* Workspace Quick Stat */}
        <div className={`px-4 py-2 rounded-xl flex items-center gap-3 ${isDarkMode ? 'bg-slate-950/60' : 'bg-slate-100'}`}>
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <div className="text-xs">
            <span className={`font-mono font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              {inquiries.length} Active Tickets
            </span>
            <p className="text-[10px] text-slate-400">98.2% S.L.A. on-time delivery</p>
          </div>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-2">
        {statuses.map(status => {
          const columnInquiries = inquiries.filter(i => i.status === status);
          return (
            <div
              key={status}
              className={`p-3 rounded-2xl flex flex-col min-w-[200px] ${
                isDarkMode ? 'bg-slate-950/20' : 'bg-slate-100/50'
              }`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3 px-1">
                <span className={`text-[11px] font-bold tracking-wide uppercase inline-flex items-center gap-1.5 ${
                  status === 'Completed' ? 'text-emerald-500' : isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    status === 'Completed' ? 'bg-emerald-500' : 'bg-slate-400'
                  }`} />
                  {status}
                </span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                  isDarkMode ? 'bg-slate-900 text-slate-400' : 'bg-white text-slate-500'
                }`}>
                  {columnInquiries.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="space-y-2.5 flex-1 max-h-[380px] overflow-y-auto pr-1">
                {columnInquiries.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 border border-dashed border-slate-300/10 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-mono">No Tickets</p>
                  </div>
                ) : (
                  columnInquiries.map(inq => (
                    <motion.div
                      layout
                      key={inq.id}
                      className={`p-3 rounded-xl border transition-all duration-300 text-xs ${
                        isDarkMode
                          ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                          : 'bg-white border-slate-200/60 hover:border-slate-300 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 mb-1.5">
                        <span className={`font-bold tracking-tight ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                          {inq.clientName}
                        </span>
                        <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${getStatusColor(status)} inline-flex items-center gap-0.5`}>
                          {getStatusIcon(status)}
                          {status}
                        </span>
                      </div>

                      <p className={`text-[11px] line-clamp-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'} leading-snug`}>
                        {inq.projectBrief.description || `${inq.projectBrief.projectType} application setup.`}
                      </p>

                      {/* Brief details tag */}
                      <div className="mt-3 pt-2 border-t border-slate-200/10 flex items-center justify-between text-[10px]">
                        <span className={`font-mono font-semibold px-2 py-0.5 rounded ${
                          isDarkMode ? 'bg-slate-950 text-slate-400' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {inq.projectBrief.projectType.toUpperCase()}
                        </span>
                        <span className="text-slate-400 font-mono">
                          {inq.projectBrief.timelineWeeks}w target
                        </span>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
