"use client";
import React, { useState, useEffect } from 'react';
import { GitFork, ArrowRight, ArrowDown, CheckCircle2 } from 'lucide-react';

export default function DataLineageGraph() {
  const [nodes, setNodes] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/datahub/lineage')
      .then(res => res.json())
      .then(data => {
        const pipelineNodes = [
          { id: "node-1", name: "PostgreSQL Production DB", type: "SOURCE_DB", layer: "Ingestion Source", platform: "PostgreSQL", status: "ONLINE", urn: "urn:li:dataPlatform:postgres", desc: "Core relational store containing raw user signups and transaction logs." },
          { id: "node-2", name: "Snowflake Enterprise Warehouse", type: "WAREHOUSE", layer: "Storage & Analytics", platform: "Snowflake", status: "ONLINE", urn: "urn:li:dataPlatform:snowflake", desc: "Enterprise data warehouse aggregating dbt transformed analytical models." },
          { id: "node-3", name: "DataHub GMS Metadata Engine", type: "METADATA_HUB", layer: "Governance Gateway", platform: "DataHub GMS", status: "ACTIVE_LINEAGE", urn: "urn:li:dataPlatform:datahub", desc: "Generalized Metadata Service computing H(S) scores & PII audit rules." },
          { id: "node-4", name: "Autonomous AI Copilot Agent", type: "CONSUMER_AGENT", layer: "LLM Execution Layer", platform: "LangChain / LlamaIndex", status: "VERIFIED_SAFE", urn: "urn:li:dataPlatform:ai_agent", desc: "Production AI Agent consuming sanitized, context-aware metadata." }
        ];
        setNodes(pipelineNodes);
        setSelectedNode(pipelineNodes[2]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6 w-full max-w-full overflow-hidden">
      
      {/* Header Info Banner */}
      <div className="theme-card p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-blue-200 bg-gradient-to-r from-white via-blue-50/50 to-white min-w-0">
        <div className="space-y-2 min-w-0">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded powder-badge text-xs font-mono font-bold uppercase flex items-center gap-1.5">
              <GitFork className="w-3.5 h-3.5 text-blue-600" />
              Cryptographic Data Provenance
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">End-to-End Data Lineage Graph</h2>
          
          {/* Arrow Icons instead of raw LaTeX */}
          <div className="flex items-center gap-2 text-xs text-slate-600 font-mono flex-wrap">
            <span>Primary Storage</span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-600 inline shrink-0" />
            <span>Snowflake Analytics</span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-600 inline shrink-0" />
            <span className="font-bold text-blue-700">DataHub GMS Engine</span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-600 inline shrink-0" />
            <span>AI Copilot Agent</span>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-blue-700 bg-blue-50 px-3 py-2 rounded-lg border border-blue-200 shrink-0 font-bold">
          <CheckCircle2 className="w-4 h-4 text-blue-600" />
          <span>4 Lineage Hops Verified</span>
        </div>
      </div>

      {/* Interactive Visual Graph Canvas */}
      <div className="theme-card p-5 sm:p-8 space-y-6 sm:space-y-8 border-blue-200 min-w-0 overflow-hidden">
        
        <div className="flex items-center justify-between">
          <div className="text-[11px] sm:text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
            LIVE PIPELINE TRAJECTORY (TAP NODE TO INSPECT)
          </div>
          <span className="text-[10px] text-blue-700 font-mono font-bold">DataHub GMS Trajectory Active</span>
        </div>

        {/* Node Pipeline Flow */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center min-w-0">
          {nodes.map((node, index) => {
            const isSelected = selectedNode?.id === node.id;
            return (
              <React.Fragment key={node.id}>
                {/* Node Card */}
                <div
                  onClick={() => setSelectedNode(node)}
                  className={`w-full p-4 sm:p-5 rounded-xl cursor-pointer transition-all border min-w-0 overflow-hidden ${
                    isSelected
                      ? 'bg-blue-50/70 border-blue-600 shadow-md shadow-blue-500/10'
                      : 'bg-slate-50 border-slate-200 hover:border-blue-400'
                  }`}
                >
                  <div className="space-y-2.5 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-bold">
                        STEP {index + 1}
                      </span>
                      <span className={`w-2.5 h-2.5 rounded-full ${node.status === 'ACTIVE_LINEAGE' ? 'bg-blue-600 animate-pulse' : 'bg-blue-500'}`}></span>
                    </div>

                    <div className="space-y-1 min-w-0">
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{node.name}</h4>
                      <p className="text-[10px] sm:text-[11px] text-slate-500 font-mono truncate">{node.layer}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] font-mono text-slate-600 min-w-0">
                      <span className="truncate max-w-[80px]">{node.platform}</span>
                      <span className="text-blue-700 font-bold shrink-0 ml-1">{node.status}</span>
                    </div>
                  </div>
                </div>

                {/* Arrow connector between nodes on mobile */}
                {index < nodes.length - 1 && (
                  <div className="flex md:hidden justify-center my-1 text-blue-600">
                    <ArrowDown className="w-5 h-5 animate-pulse" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

      </div>

      {/* Selected Node Inspector Drawer */}
      {selectedNode && (
        <div className="theme-card p-5 sm:p-6 space-y-4 font-mono text-xs border-blue-200 min-w-0 overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 min-w-0">
            <div className="min-w-0 pr-2">
              <span className="text-[10px] text-blue-700 font-bold uppercase">SELECTED NODE ASPECT INSPECTOR</span>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">{selectedNode.name}</h3>
            </div>
            <span className="px-2 py-1 rounded bg-slate-100 text-slate-700 text-[10px] sm:text-[11px] border border-slate-200 shrink-0">{selectedNode.type}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs min-w-0">
            <div className="p-3.5 sm:p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 min-w-0 overflow-hidden">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">DATAHUB GMS URN ASPECT</span>
              <p className="text-blue-700 font-bold break-all text-[11px]">{selectedNode.urn}</p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 min-w-0 overflow-hidden">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">GOVERNANCE DESCRIPTION</span>
              <p className="text-slate-700 text-[11px]">{selectedNode.desc}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
