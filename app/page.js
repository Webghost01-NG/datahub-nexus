"use client";
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import MetadataExplorer from '../components/MetadataExplorer';
import PIIScanner from '../components/PIIScanner';
import DataLineageGraph from '../components/DataLineageGraph';
import AgentCopilot from '../components/AgentCopilot';
import Footer from '../components/Footer';
import { Sparkles, ShieldCheck, Database, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [activeTab, setActiveTab] = useState('explorer');

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0D14] text-slate-100 font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        
        {/* Welcome Walkthrough Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="theme-card p-5 sm:p-6 border-emerald-500/30 bg-gradient-to-r from-[#111622] via-[#151C2C] to-[#0D121D]"
        >
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">How DataHub Nexus AI Protects Production AI Agents</h1>
                  <p className="text-xs text-slate-400">Autonomous Metadata Context Governance & PII Shielding Engine</p>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold shrink-0">
                100% DataHub GMS Compliant
              </span>
            </div>

            {/* 3 Step Workflow */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-3.5 sm:p-4 rounded-xl bg-[#0D121D] border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <Database className="w-4 h-4" />
                  <span>1. Schema Context Ingestion</span>
                </div>
                <p className="text-slate-400 text-[11px]">Indexes PostgreSQL, Snowflake & BigQuery schemas with mathematical health scores <span className="text-emerald-400 font-bold">H(S)</span>.</p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl bg-[#0D121D] border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>2. Autonomous PII Masking</span>
                </div>
                <p className="text-slate-400 text-[11px]">Detects sensitive columns (email, card_hash) and redacts raw data before LLMs execute queries.</p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl bg-[#0D121D] border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <Bot className="w-4 h-4" />
                  <span>3. Verified AI Execution</span>
                </div>
                <p className="text-slate-400 text-[11px]">Provides AI agents with real-time DataHub lineage context to eliminate query hallucinations.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Animated Dynamic Tab Content View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'explorer' && <MetadataExplorer />}
            {activeTab === 'pii' && <PIIScanner />}
            {activeTab === 'lineage' && <DataLineageGraph />}
            {activeTab === 'copilot' && <AgentCopilot />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
