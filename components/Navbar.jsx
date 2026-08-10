"use client";
import React from 'react';
import { Database, ShieldCheck, Cpu, Terminal, Layers } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <header className="sticky top-0 z-50 bg-[#090d16]/80 backdrop-blur-xl border-b border-sky-500/20 px-4 sm:px-8 py-4">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-600 to-purple-600 p-0.5 shadow-lg shadow-sky-500/30">
            <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
              <Database className="w-5 h-5 text-sky-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight text-white font-sans">
                DataHub <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400">Nexus AI</span>
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/30 text-[10px] font-mono font-bold">v0.12.0</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">Autonomous Metadata & Context Engine for AI Agents</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs">
          <button
            onClick={() => setActiveTab('explorer')}
            className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'explorer' 
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Metadata Explorer</span>
          </button>

          <button
            onClick={() => setActiveTab('scanner')}
            className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'scanner' 
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PII Security Scanner</span>
          </button>

          <button
            onClick={() => setActiveTab('lineage')}
            className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'lineage' 
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Lineage Graph</span>
          </button>

          <button
            onClick={() => setActiveTab('copilot')}
            className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'copilot' 
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>AI Copilot</span>
          </button>
        </nav>

        {/* Integration Status Badge */}
        <div className="hidden lg:flex items-center gap-2 font-mono text-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="text-emerald-400 font-bold">DataHub Context Engine Active</span>
        </div>

      </div>
    </header>
  );
}
