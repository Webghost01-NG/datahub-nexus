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
    <header className="border-b border-[#1E2638] bg-[#0D121D]/95 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between py-3 sm:h-16 gap-3 sm:gap-0">
          
          {/* Custom Cybernetic Logo Brand */}
          <div className="flex items-center justify-between w-full sm:w-auto">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <Logo className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white tracking-tight text-sm sm:text-base">DataHub Nexus AI</span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">v1.0</span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-400 font-mono">Autonomous Metadata Engine for AI Agents</p>
              </div>
            </div>

            <div className="flex sm:hidden items-center gap-1.5 font-mono text-[10px] text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>GMS Active</span>
            </div>
          </div>

          {/* Mobile & Desktop Motion Tabs */}
          <nav className="flex items-center gap-1 bg-[#111622] p-1 rounded-xl border border-[#1E2638] w-full sm:w-auto overflow-x-auto scrollbar-none relative">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 z-10 ${
                    isActive ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabPill"
                      className="absolute inset-0 bg-emerald-500/15 border border-emerald-500/30 rounded-lg -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Status Badge */}
          <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>DataHub GMS Active</span>
          </div>

        </div>
      </div>
    </header>
  );
}
