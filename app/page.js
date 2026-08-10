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
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        
        {/* White / Royal Blue Walkthrough Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="theme-card p-5 sm:p-6 border-blue-200 bg-gradient-to-r from-white via-blue-50/50 to-white"
        >
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-100/80 text-blue-700 border border-blue-200">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">How DataHub Nexus AI Protects Production AI Agents</h1>
                  <p className="text-xs text-slate-600">Autonomous Metadata Context Governance & PII Shielding Engine</p>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full powder-badge text-xs font-mono font-bold shrink-0">
                100% DataHub GMS Compliant
              </span>
            </div>

            {/* 3 Step Workflow */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                className="p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 space-y-1.5 shadow-sm"
              >
                <div className="flex items-center gap-2 text-blue-700 font-bold">
                  <Database className="w-4 h-4 text-blue-600" />
                  <span>1. Schema Context Ingestion</span>
                </div>
                <p className="text-slate-600 text-[11px]">Indexes PostgreSQL, Snowflake & BigQuery schemas with mathematical health scores <span className="text-blue-700 font-bold">H(S)</span>.</p>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                className="p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 space-y-1.5 shadow-sm"
              >
                <div className="flex items-center gap-2 text-blue-700 font-bold">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>2. Autonomous PII Masking</span>
                </div>
                <p className="text-slate-600 text-[11px]">Detects sensitive columns (email, card_hash) and redacts raw data before LLMs execute queries.</p>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                className="p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 space-y-1.5 shadow-sm"
              >
                <div className="flex items-center gap-2 text-blue-700 font-bold">
                  <Bot className="w-4 h-4 text-blue-600" />
                  <span>3. Verified AI Execution</span>
                </div>
                <p className="text-slate-600 text-[11px]">Provides AI agents with real-time DataHub lineage context to eliminate query hallucinations.</p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Animated Dynamic Tab Content View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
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
