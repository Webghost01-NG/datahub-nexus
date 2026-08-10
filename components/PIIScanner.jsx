"use client";
import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Play, RefreshCw, FileText, Lock, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PIIScanner() {
  const [inputText, setInputText] = useState(
    "SELECT id, email, credit_card_hash FROM public.users WHERE email = 'john.doe@enterprise.com' AND credit_card_hash = '4532-8921-5543-9012';"
  );
  const [scanResult, setScanResult] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [copied, setCopied] = useState(false);

  const samplePresets = [
    { label: "SQL Query with Email & Card", text: "SELECT user_id, email, card_number FROM users WHERE email = 'sarah.connor@cyberdyne.io' AND card_number = '4111-2222-3333-4444';" },
    { label: "LLM Prompt with SSN & IP", text: "Please process onboarding record for SSN: 987-65-4321 connecting from IP 192.168.1.107." },
    { label: "Clean Analytics Query", text: "SELECT COUNT(order_id), SUM(amount_usd) FROM analytics.orders_fact WHERE status = 'COMPLETED';" }
  ];

  const handleRunScan = async () => {
    if (!inputText.trim()) return;
    setScanning(true);
    try {
      const res = await fetch('/api/datahub/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: inputText })
      });
      const data = await res.json();
      setScanResult(data);
    } catch (err) {
      console.error("Scan error:", err);
    } finally {
      setScanning(false);
    }
  };

  const handleCopyRedacted = () => {
    if (scanResult?.sanitizedQuery) {
      navigator.clipboard.writeText(scanResult.sanitizedQuery);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Banner */}
      <div className="theme-card p-5 sm:p-6 bg-gradient-to-r from-[#0E1A33] via-[#112247] to-[#0A1224] border-blue-500/30 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="px-2.5 py-1 rounded powder-badge text-xs font-mono font-bold uppercase inline-flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-blue-300" />
              DataHub Real-Time Privacy Shield
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Autonomous PII Security & Entropy Scanner</h2>
          </div>

          <span className="px-3 py-1 rounded-full powder-badge text-xs font-mono font-bold shrink-0">
            Regex & Entropy Engine Active
          </span>
        </div>

        {/* 1-Click Preset Samples */}
        <div className="pt-2 border-t border-blue-900/40 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-blue-200/80 font-bold uppercase">1-CLICK SAMPLE PRESETS:</span>
          {samplePresets.map((preset, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setInputText(preset.text);
                setScanResult(null);
              }}
              className="px-2.5 py-1 rounded-md bg-blue-950/80 hover:bg-blue-900/60 text-blue-200 border border-blue-800 text-[11px] font-mono transition-all cursor-pointer"
            >
              {preset.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Main Scanner Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Input Code Console */}
        <div className="theme-card p-5 space-y-4 border-blue-500/30">
          <div className="flex items-center justify-between border-b border-blue-900/50 pb-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-400" />
              <span className="font-bold text-xs font-mono text-white uppercase">INPUT QUERY / PROMPT PAYLOAD</span>
            </div>
            <span className="text-[10px] text-blue-300/70 font-mono">Raw Context</span>
          </div>

          <textarea
            rows={7}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste SQL query or AI agent prompt here to scan for PII vulnerabilities..."
            className="w-full p-4 rounded-xl glass-input text-xs font-mono text-white leading-relaxed resize-none focus:outline-none"
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleRunScan}
            disabled={scanning || !inputText.trim()}
            className="w-full py-3 px-4 rounded-xl royal-btn text-white font-mono font-bold text-xs transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {scanning ? <RefreshCw className="w-4 h-4 animate-spin text-white" /> : <Play className="w-4 h-4 fill-white" />}
            <span>{scanning ? "COMPUTING ENTROPY SCAN..." : "RUN PII SECURITY SCAN"}</span>
          </motion.button>
        </div>

        {/* Scan Results Console */}
        <div className="theme-card p-5 space-y-4 border-blue-500/30">
          <div className="flex items-center justify-between border-b border-blue-900/50 pb-3">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-300" />
              <span className="font-bold text-xs font-mono text-white uppercase">SANITIZED AI CONTEXT OUTPUT</span>
            </div>

            {scanResult && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopyRedacted}
                className="px-2.5 py-1 rounded bg-blue-900/40 hover:bg-blue-800/60 text-blue-200 border border-blue-500/30 text-[11px] font-mono flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check className="w-3 h-3 text-blue-300" /> : <Sparkles className="w-3 h-3" />}
                <span>{copied ? "Copied" : "Copy Output"}</span>
              </motion.button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {scanResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 font-mono text-xs"
              >
                {/* Risk Score Pill */}
                <div className="p-3.5 rounded-xl bg-[#081020] border border-blue-900/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-300" />
                    <span className="text-slate-300 text-[11px]">PII Audit Risk Status:</span>
                  </div>
                  <span className={`px-2.5 py-1 rounded text-xs font-bold ${
                    scanResult.piiDetected ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  }`}>
                    {scanResult.piiDetected ? `RISK DETECTED (${scanResult.detectedAttributes?.length} Attributes)` : 'SAFE - ZERO PII DETECTED'}
                  </span>
                </div>

                {/* Redacted Output Box */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-blue-300 uppercase font-bold block">SANITIZED PROMPT FOR LLM INFERENCE</span>
                  <div className="p-4 rounded-xl bg-[#081020] border border-blue-900/60 text-blue-200 text-xs leading-relaxed break-all max-h-48 overflow-y-auto">
                    {scanResult.sanitizedQuery}
                  </div>
                </div>

                {/* Detected Attributes List */}
                {scanResult.detectedAttributes?.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-blue-300 uppercase font-bold block">AUDITED SENSITIVE ATTRIBUTES</span>
                    <div className="flex flex-wrap gap-2">
                      {scanResult.detectedAttributes.map((attr, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                          {attr.type}: {attr.maskType}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-2 text-slate-400 font-mono text-xs">
                <ShieldCheck className="w-8 h-8 text-blue-500/40 animate-pulse" />
                <p>Click "RUN PII SECURITY SCAN" or select a preset sample to test real-time data masking.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
