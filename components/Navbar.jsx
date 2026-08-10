"use client";
import React from 'react';
import { Database, ShieldAlert, GitFork, Bot, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from './Logo';

export default function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'explorer', label: 'Metadata Explorer', icon: Database },
    { id: 'pii', label: 'PII Security', icon: ShieldAlert },
    { id: 'lineage', label: 'Lineage Graph', icon: GitFork },
    { id: 'copilot', label: 'AI Copilot', icon: Bot },
  ];

  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between py-2.5 sm:h-16 gap-2.5 sm:gap-0">
          
          {/* Clickable Royal Blue Logo Brand (Navigates to Home / Explorer) */}
          <div className="flex items-center justify-between w-full sm:w-auto">
            <button 
              onClick={() => setActiveTab('explorer')}
              className="flex items-center gap-2.5 text-left cursor-pointer group transition-transform hover:scale-[1.01] shrink-0"
              title="Return to Home"
            >
              <div className="p-2 rounded-xl bg-gradient-to-br from-blue-50 via-blue-100/60 to-blue-50 border border-blue-200/80 flex items-center justify-center shadow-sm group-hover:border-blue-500 transition-all">
                <Logo className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-slate-900 tracking-tight text-sm sm:text-base group-hover:text-blue-700 transition-colors whitespace-nowrap">
                    DataHub Nexus <span className="text-blue-600">AI</span>
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-mono powder-badge font-bold flex items-center gap-0.5 shrink-0">
                    <Sparkles className="w-2.5 h-2.5 text-blue-600" />
                    v1.0
                  </span>
                </div>
                <p className="text-[9px] sm:text-[11px] text-slate-500 font-mono font-medium truncate max-w-[200px] sm:max-w-none">Metadata Engine for AI Agents</p>
              </div>
            </button>

            <div className="hidden xs:flex sm:hidden items-center gap-1 font-mono text-[9px] text-blue-600 font-bold shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
              <span>GMS</span>
            </div>
          </div>

          {/* Mobile & Desktop Motion Tabs */}
          <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 w-full sm:w-auto overflow-x-auto scrollbar-none relative">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 z-10 ${
                    isActive ? 'text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabPill"
                      className="absolute inset-0 royal-btn rounded-lg -z-10"
                      transition={{ type: "spring", stiffness: 500, damping: 28 }}
                    />
                  )}
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Status Badge */}
          <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-slate-600 font-semibold shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse shadow-[0_0_8px_#3B82F6]"></span>
            <span>DataHub GMS Active</span>
          </div>

        </div>
      </div>
    </header>
  );
}
