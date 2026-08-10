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
    const randomNum = Math.floor(Math.random() * 900 + 100);
    const tableName = `raw_ingest.telemetry_${randomNum}`;
    const newId = `table-${Date.now().toString().slice(-4)}`;

    const newSchema = {
      id: newId,
      name: tableName,
      database: "Snowflake Enterprise Warehouse",
      owner: "urn:li:corpuser:ai-pipeline",
      entityType: "DATASET",
      healthScore: Math.floor(Math.random() * 12) + 88,
      rowCount: Math.floor(Math.random() * 500000) + 100000,
      piiRiskLevel: "PII_MASKED",
      urn: `urn:li:dataset:(urn:li:dataPlatform:snowflake,${tableName},PROD)`,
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
    <div className="space-y-6 w-full max-w-full overflow-hidden">
      
      {/* Banner */}
      <div className="theme-card p-4 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-gradient-to-r from-white via-blue-50/60 to-white border-blue-200 min-w-0">
        <div className="space-y-1.5 max-w-3xl min-w-0">
          <span className="px-2.5 py-1 rounded powder-badge text-[10px] sm:text-xs font-mono font-bold uppercase inline-flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-blue-600" />
            DataHub Enterprise Metadata Intelligence
          </span>
          <h2 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">
            Schema Context & Health Gateway
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Evaluates real-time schema completeness, privacy annotations, and mathematical health score <span className="font-mono text-blue-700 font-bold">H(S)</span> to ensure AI agents query verified data assets.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleGenerateSyntheticSchema}
          className="w-full sm:w-auto py-2.5 px-4 rounded-lg royal-btn font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4 fill-white" />
          <span>Ingest Synthetic Schema</span>
        </motion.button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-w-0">
        
        {/* Dataset Table List */}
        <div className="lg:col-span-2 space-y-4 min-w-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
            <h3 className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <Server className="w-4 h-4 text-blue-600" />
              INGESTED ENTITIES ({filteredSchemas.length})
            </h3>
            
            <div className="w-full sm:w-56">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Filter entities..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg glass-input text-xs font-mono text-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 min-w-0">
            <AnimatePresence>
              {filteredSchemas.map((schema, index) => (
                <motion.div
                  key={schema.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  whileHover={{ scale: 1.01, x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedSchema(schema)}
                  className={`theme-card p-4 sm:p-5 cursor-pointer theme-card-hover min-w-0 overflow-hidden ${
                    selectedSchema?.id === schema.id ? 'border-blue-600 bg-blue-50/40 shadow-md shadow-blue-500/10' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
                    <div className="space-y-1 min-w-0 flex-1 w-full">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono font-bold text-sm sm:text-base text-slate-900 truncate">{schema.name}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-mono border border-slate-200">{schema.entityType}</span>
                      </div>
                      <p className="text-xs text-slate-600 font-mono truncate">{schema.database}</p>
                      
                      {/* Truncated URN text so it never breaks mobile card boundaries */}
                      <p className="text-[10px] text-blue-600 font-mono truncate block w-full max-w-full">
                        {schema.urn}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 font-mono text-xs shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div className="text-left sm:text-right">
                        <span className="text-[9px] text-slate-500 block uppercase font-bold">HEALTH H(S)</span>
                        <span className="text-blue-700 font-bold text-sm sm:text-base">{schema.healthScore}%</span>
                      </div>

                      <div className="text-right">
                        <span className="text-[9px] text-slate-500 block uppercase font-bold">ROW COUNT</span>
                        <span className="text-slate-900 font-bold text-xs">{schema.rowCount.toLocaleString()}</span>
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
            key={selectedSchema.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="theme-card p-4 sm:p-5 space-y-4 font-mono text-xs border-blue-200 min-w-0 overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 min-w-0">
              <div className="min-w-0 pr-2">
                <h4 className="font-bold text-slate-900 text-sm truncate">{selectedSchema.name}</h4>
                <p className="text-slate-500 text-[10px] truncate">{selectedSchema.owner}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleCopyJson(selectedSchema)}
                className="py-1 px-2.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-[11px] transition-all flex items-center gap-1 cursor-pointer font-bold shrink-0"
              >
                {copiedText ? <Check className="w-3 h-3 text-blue-600" /> : <Copy className="w-3 h-3" />}
                <span>{copiedText || "Copy JSON"}</span>
              </motion.button>
            </div>

            <div className="space-y-2 min-w-0">
              <span className="text-[10px] text-blue-700 font-bold uppercase block">COLUMN PRIVACY ANNOTATIONS</span>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {selectedSchema.columns.map((col, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1 min-w-0 overflow-hidden"
                  >
                    <div className="flex items-center justify-between min-w-0">
                      <span className="font-bold text-blue-700 truncate">{col.name}</span>
                      <span className="text-[10px] text-slate-500 shrink-0 ml-2">{col.type}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] flex-wrap gap-1">
                      <span className="text-slate-600 truncate max-w-[150px] sm:max-w-[180px]">{col.description}</span>
                      {col.pii ? (
                        <span className="text-amber-700 font-bold flex items-center gap-1 shrink-0">
                          <ShieldAlert className="w-3 h-3 text-amber-600" /> PII ({col.mask})
                        </span>
                      ) : (
                        <span className="text-blue-700 font-bold flex items-center gap-1 shrink-0">
                          <ShieldCheck className="w-3 h-3 text-blue-600" /> SAFE
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

      </div>

      {/* Live DataHub MCP Event Telemetry Log Stream */}
      <div className="theme-card p-4 sm:p-5 space-y-3 font-mono text-xs border-blue-200 min-w-0 overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 pb-2.5 gap-1">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="font-bold text-slate-900 uppercase text-[11px] sm:text-xs">DATAHUB METADATA CHANGE PROPOSAL (MCP) TELEMETRY</span>
          </div>
          <span className="text-[10px] text-slate-500 font-semibold shrink-0">DataHub GMS Active</span>
        </div>

        <div className="space-y-1.5 max-h-40 overflow-y-auto overflow-x-hidden">
          {mcpEvents.map((evt, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-2 rounded bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[10px] sm:text-[11px] min-w-0 gap-1"
            >
              <div className="flex items-center gap-2 min-w-0 flex-1 w-full sm:w-auto">
                <span className="text-[9px] text-slate-400 shrink-0">[{evt.time}]</span>
                <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 text-[9px] font-bold border border-blue-200 shrink-0">{evt.type}</span>
                <span className="text-slate-700 truncate max-w-[180px] sm:max-w-md">{evt.urn}</span>
              </div>
              <span className="text-blue-700 font-bold shrink-0 self-end sm:self-auto">{evt.status}</span>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
