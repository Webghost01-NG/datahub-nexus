"use client";
import React from 'react';
import { Database, ShieldAlert, GitFork, Bot } from 'lucide-react';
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
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between py-3 sm:h-16 gap-3 sm:gap-0">
          
          {/* Clickable Royal Blue Logo Brand (Navigates to Home / Explorer) */}
          <div className="flex items-center justify-between w-full sm:w-auto">
            <button 
              onClick={() => setActiveTab('explorer')}
              className="flex items-center gap-3 text-left cursor-pointer group transition-opacity hover:opacity-90"
              title="Return to Home"
            >
              <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shadow-sm group-hover:border-blue-400 transition-colors">
                <Logo className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 tracking-tight text-sm sm:text-base group-hover:text-blue-700 transition-colors">DataHub Nexus AI</span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono powder-badge font-bold">v1.0</span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-500 font-mono">Metadata Engine for AI Agents</p>
              </div>
            </button>

            <div className="flex sm:hidden items-center gap-1.5 font-mono text-[10px] text-blue-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span>GMS Active</span>
            </div>
          </div>

          {/* Mobile & Desktop Motion Tabs */}
          <nav className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-200 w-full sm:w-auto overflow-x-auto scrollbar-none relative">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 z-10 ${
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
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Status Badge */}
          <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-slate-600 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
            <span>DataHub GMS Active</span>
          </div>

        </div>
      </div>
    </header>
  );
}
