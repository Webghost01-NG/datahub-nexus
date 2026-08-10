"use client";
import React, { useState, useEffect } from 'react';
import { Database, ShieldCheck, ShieldAlert, Check, Copy, ExternalLink, Activity, Search, Server, Terminal, Sparkles, RefreshCw } from 'lucide-react';

export default function MetadataExplorer() {
  const [schemas, setSchemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSchema, setSelectedSchema] = useState(null);
  const [copiedText, setCopiedText] = useState(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [mcpEvents, setMcpEvents] = useState([]);

  useEffect(() => {
    fetch('/api/datahub/schema')
      .then(res => res.json())
      .then(data => {
        setSchemas(data.schemas || []);
        setSelectedSchema(data.schemas?.[0] || null);
        setLoading(false);

        // Pre-populate DataHub MCP Event Telemetry
        setMcpEvents([
          { time: new Date().toLocaleTimeString(), type: "MCP_INGESTION", urn: "urn:li:dataset:(urn:li:dataPlatform:postgres,public.users,PROD)", aspect: "schemaMetadata", status: "HEALTH_SCORE_92%" },
          { time: new Date(Date.now() - 30000).toLocaleTimeString(), type: "MCP_LINEAGE", urn: "urn:li:dataset:(urn:li:dataPlatform:snowflake,analytics.orders_fact,PROD)", aspect: "upstreamLineage", status: "VERIFIED" },
          { time: new Date(Date.now() - 60000).toLocaleTimeString(), type: "MCP_GOVERNANCE", urn: "urn:li:dataset:(urn:li:dataPlatform:bigquery,ai_ops.agent_execution_traces,PROD)", aspect: "datasetProperties", status: "PII_AUDITED" }
        ]);
      });
  }, []);

  const handleCopyJson = (obj) => {
    navigator.clipboard.writeText(JSON.stringify(obj, null, 2));
    setCopiedText("JSON Copied");
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleGenerateSyntheticSchema = () => {
    const newId = `table-${Date.now().toString().slice(-4)}`;
    const newSchema = {
      id: newId,
      name: `raw_ingest.telemetry_${Math.floor(Math.random()*900+100)}`,
      database: "Snowflake Enterprise Warehouse",
      owner: "urn:li:corpuser:ai-pipeline",
      entityType: "DATASET",
      healthScore: Math.floor(Math.random() * 15) + 85,
      rowCount: Math.floor(Math.random() * 500000) + 100000,
      piiRiskLevel: "PII_MASKED",
      urn: `urn:li:dataset:(urn:li:dataPlatform:snowflake,raw_ingest.telemetry_${newId},PROD)`,
      columns: [
        { name: "event_id", type: "UUID", isPrimary: true, pii: false, description: "Unique event identifier" },
        { name: "customer_email", type: "VARCHAR(255)", isPrimary: false, pii: true, mask: "HASH_SHA256", description: "Hashed user email" },
        { name: "ip_address", type: "VARCHAR(45)", isPrimary: false, pii: true, mask: "REDACT_PARTIAL", description: "Client IP origin" }
      ]
    };

    setSchemas(prev => [newSchema, ...prev]);
    setSelectedSchema(newSchema);

    // Push new MCP Event log
    setMcpEvents(prev => [
      { time: new Date().toLocaleTimeString(), type: "MCP_INGESTION", urn: newSchema.urn, aspect: "schemaMetadata", status: "HEALTH_SCORE_" + newSchema.healthScore + "%" },
      ...prev
    ]);
  };

  const filteredSchemas = schemas.filter(s => 
    s.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
    s.database.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-8 font-sans">
      
      {/* Hero Banner */}
      <div className="theme-card p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-4xl">
            <span className="px-3.5 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-mono font-bold uppercase flex items-center gap-1.5 w-fit">
              <Database className="w-4 h-4 text-sky-400" />
              DATAHUB ENTERPRISE METADATA INTELLIGENCE
            </span>
            <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tight">
              Schema Context & Health Gateway
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Provides real-time schema definitions, column privacy annotations, and mathematical health scoring <span className="font-mono text-sky-400">H(S)</span> to ensure AI agents query safe, compliant data assets.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={handleGenerateSyntheticSchema}
              className="py-3 px-5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-mono text-xs font-bold transition-all shadow-lg shadow-sky-500/20 flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>Ingest Synthetic Schema</span>
            </button>
          </div>
        </div>
      </div>

      {/* Schema Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Schema Table List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Server className="w-4 h-4 text-sky-400" />
              INGESTED DATASETS & AI MODELS ({filteredSchemas.length})
            </h3>
            
            <div className="w-full sm:w-64">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Filter entities..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900/90 border border-sky-500/30 text-xs font-mono text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredSchemas.map((schema) => (
              <div
                key={schema.id}
                onClick={() => setSelectedSchema(schema)}
                className={`theme-card p-6 cursor-pointer transition-all hover:border-sky-400/60 ${
                  selectedSchema?.id === schema.id ? 'border-sky-400 bg-sky-950/20' : ''
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-lg text-white">{schema.name}</span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono font-bold">{schema.entityType}</span>
                    </div>
                    <p className="text-xs text-slate-400 font-mono">{schema.database}</p>
                    <p className="text-[10px] text-sky-400/80 font-mono truncate max-w-md">{schema.urn}</p>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-xs shrink-0">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">HEALTH SCORE H(S)</span>
                      <span className="text-emerald-400 font-black text-base">{schema.healthScore}%</span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">ROW COUNT</span>
                      <span className="text-white font-bold text-sm">{schema.rowCount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Schema Inspector */}
        {selectedSchema && (
          <div className="theme-card p-6 space-y-6 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h4 className="font-bold text-white text-base">{selectedSchema.name}</h4>
                <p className="text-slate-400 text-[11px]">{selectedSchema.owner}</p>
              </div>
              <button
                onClick={() => handleCopyJson(selectedSchema)}
                className="py-1.5 px-3 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 font-bold transition-all flex items-center gap-1 cursor-pointer"
              >
                {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedText || "Copy Metadata"}</span>
              </button>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">COLUMN SCHEMA & PRIVACY ANNOTATIONS</span>
              <div className="space-y-2">
                {selectedSchema.columns.map((col, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sky-400">{col.name}</span>
                      <span className="text-[10px] text-slate-400">{col.type}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-400">{col.description}</span>
                      {col.pii ? (
                        <span className="text-rose-400 font-bold flex items-center gap-1">
                          <ShieldAlert className="w-3 h-3 text-rose-400" /> PII ({col.mask})
                        </span>
                      ) : (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-400" /> SAFE
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Live DataHub MCP Event Telemetry Log Stream */}
      <div className="theme-card p-6 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-sky-400" />
            <span className="font-bold text-white uppercase tracking-wider">DATAHUB METADATA CHANGE PROPOSAL (MCP) EVENT TELEMETRY</span>
          </div>
          <span className="text-[10px] text-slate-400">DataHub GMS Stream Active</span>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto">
          {mcpEvents.map((evt, idx) => (
            <div key={idx} className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] text-slate-500">[{evt.time}]</span>
                <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30 text-[10px] font-bold">{evt.type}</span>
                <span className="text-slate-300 font-semibold truncate max-w-md">{evt.urn}</span>
              </div>
              <span className="text-emerald-400 font-bold shrink-0">{evt.status}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
