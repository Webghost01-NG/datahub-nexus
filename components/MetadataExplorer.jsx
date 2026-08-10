"use client";
import React, { useState, useEffect } from 'react';
import { Database, ShieldCheck, ShieldAlert, Check, Copy, Search, Server, Terminal, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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

        setMcpEvents([
          { time: new Date().toLocaleTimeString(), type: "MCP_INGESTION", urn: "urn:li:dataset:(urn:li:dataPlatform:postgres,public.users,PROD)", aspect: "schemaMetadata", status: "HEALTH_92%" },
          { time: new Date(Date.now() - 30000).toLocaleTimeString(), type: "MCP_LINEAGE", urn: "urn:li:dataset:(urn:li:dataPlatform:snowflake,analytics.orders_fact,PROD)", aspect: "upstreamLineage", status: "VERIFIED" },
          { time: new Date(Date.now() - 60000).toLocaleTimeString(), type: "MCP_GOVERNANCE", urn: "urn:li:dataset:(urn:li:dataPlatform:bigquery,ai_ops.agent_execution_traces,PROD)", aspect: "datasetProperties", status: "AUDITED" }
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
      healthScore: Math.floor(Math.random() * 12) + 88,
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

    setMcpEvents(prev => [
      { time: new Date().toLocaleTimeString(), type: "MCP_INGESTION", urn: newSchema.urn, aspect: "schemaMetadata", status: "HEALTH_" + newSchema.healthScore + "%" },
      ...prev
    ]);
  };

  const filteredSchemas = schemas.filter(s => 
    s.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
    s.database.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="theme-card p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold uppercase inline-flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5" />
            DataHub Enterprise Metadata Intelligence
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Schema Context & Health Gateway
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Evaluates real-time schema completeness, privacy annotations, and mathematical health score <span className="font-mono text-emerald-400 font-bold">H(S)</span> to ensure AI agents query verified data assets.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleGenerateSyntheticSchema}
          className="py-2.5 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4 fill-slate-950" />
          <span>Ingest Synthetic Schema</span>
        </motion.button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dataset Table List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-400" />
              INGESTED ENTITIES ({filteredSchemas.length})
            </h3>
            
            <div className="w-full sm:w-56">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Filter entities..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#0D121D] border border-[#242E42] text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <AnimatePresence>
              {filteredSchemas.map((schema, index) => (
                <motion.div
                  key={schema.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedSchema(schema)}
                  className={`theme-card p-4 sm:p-5 cursor-pointer theme-card-hover ${
                    selectedSchema?.id === schema.id ? 'border-emerald-500 bg-[#151C2C]' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-sm sm:text-base text-white">{schema.name}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">{schema.entityType}</span>
                      </div>
                      <p className="text-xs text-slate-400 font-mono">{schema.database}</p>
                      <p className="text-[10px] text-slate-500 font-mono truncate max-w-md">{schema.urn}</p>
                    </div>

                    <div className="flex items-center gap-4 font-mono text-xs shrink-0">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block uppercase">HEALTH H(S)</span>
                        <span className="text-emerald-400 font-bold text-sm sm:text-base">{schema.healthScore}%</span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block uppercase">ROW COUNT</span>
                        <span className="text-slate-200 font-bold text-xs">{schema.rowCount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Schema Inspector */}
        {selectedSchema && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="theme-card p-5 space-y-4 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h4 className="font-bold text-white text-sm">{selectedSchema.name}</h4>
                <p className="text-slate-400 text-[10px]">{selectedSchema.owner}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCopyJson(selectedSchema)}
                className="py-1 px-2.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] transition-all flex items-center gap-1 cursor-pointer"
              >
                {copiedText ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedText || "Copy JSON"}</span>
              </motion.button>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">COLUMN PRIVACY ANNOTATIONS</span>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {selectedSchema.columns.map((col, i) => (
                  <div key={i} className="p-3 rounded-lg bg-[#0D121D] border border-slate-800/80 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-400">{col.name}</span>
                      <span className="text-[10px] text-slate-400">{col.type}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-400">{col.description}</span>
                      {col.pii ? (
                        <span className="text-amber-400 font-bold flex items-center gap-1">
                          <ShieldAlert className="w-3 h-3" /> PII ({col.mask})
                        </span>
                      ) : (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> SAFE
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

      </div>

      {/* Live DataHub MCP Event Telemetry Log Stream */}
      <div className="theme-card p-5 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-white uppercase">DATAHUB METADATA CHANGE PROPOSAL (MCP) EVENT TELEMETRY</span>
          </div>
          <span className="text-[10px] text-slate-500">DataHub GMS Active</span>
        </div>

        <div className="space-y-1.5 max-h-40 overflow-y-auto">
          {mcpEvents.map((evt, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-2 rounded bg-[#0D121D] border border-slate-800/60 flex items-center justify-between text-[11px]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] text-slate-500">[{evt.time}]</span>
                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-bold">{evt.type}</span>
                <span className="text-slate-300 truncate max-w-md">{evt.urn}</span>
              </div>
              <span className="text-emerald-400 font-bold shrink-0">{evt.status}</span>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
