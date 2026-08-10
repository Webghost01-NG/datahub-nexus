"use client";
import React, { useState, useEffect } from 'react';
import { Layers, ArrowRight, Activity, Server, Cpu, Database } from 'lucide-react';

export default function DataLineageGraph() {
  const [lineage, setLineage] = useState(null);

  useEffect(() => {
    fetch('/api/datahub/lineage')
      .then(res => res.json())
      .then(data => setLineage(data));
  }, []);

  return (
    <div className="space-y-8 font-sans">
      <div className="theme-card p-8 space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="w-6 h-6 text-sky-400" />
          <h2 className="text-2xl font-bold text-white">Cryptographic Data Lineage & Provenance Graph</h2>
        </div>
        <p className="text-sm text-slate-400">
          Visualizes end-to-end data provenance flow from source database engines through DataHub Context Engine to production AI agents.
        </p>

        {lineage && (
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6 font-mono text-xs overflow-x-auto">
            <div className="flex items-center justify-between min-w-[700px] gap-4">
              {lineage.nodes.map((node, i) => (
                <React.Fragment key={node.id}>
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-sky-500/30 text-center space-y-1 min-w-[140px]">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">{node.type}</span>
                    <span className="font-bold text-white block text-xs truncate">{node.label}</span>
                    <span className="text-[10px] text-emerald-400 font-bold block">{node.status}</span>
                  </div>
                  {i < lineage.nodes.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-sky-400 shrink-0 animate-pulse" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
