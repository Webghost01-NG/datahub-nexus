"use client";
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import MetadataExplorer from '@/components/MetadataExplorer';
import PIIScanner from '@/components/PIIScanner';
import DataLineageGraph from '@/components/DataLineageGraph';
import AgentCopilot from '@/components/AgentCopilot';
import Footer from '@/components/Footer';

export default function Page() {
  const [activeTab, setActiveTab] = useState('explorer');

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-8 py-8 space-y-8">
        {activeTab === 'explorer' && <MetadataExplorer />}
        {activeTab === 'scanner' && <PIIScanner />}
        {activeTab === 'lineage' && <DataLineageGraph />}
        {activeTab === 'copilot' && <AgentCopilot />}
      </main>

      <Footer />
    </div>
  );
}
