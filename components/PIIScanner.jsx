"use client";
import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Zap, Lock, RefreshCw, Check } from 'lucide-react';

export default function PIIScanner() {
  const [inputText, setInputText] = useState(
    "SELECT email, credit_card_hash, ssn_number FROM public.users WHERE email = 'john.doe@enterprise.com' AND ssn = '123-45-6789';"
  );
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleRunScan = async () => {
    setIsScanning(true);
    const res = await fetch('/api/datahub/scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inputQuery: inputText })
    });
    const data = await res.json();
    setScanResult(data);
    setIsScanning(false);
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="theme-card p-8 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-sky-400" />
          <h2 className="text-2xl font-bold text-white">Autonomous PII & Governance Scanner</h2>
        </div>
        <p className="text-sm text-slate-400">
          Paste SQL queries, prompts, or schema definitions to automatically scan for sensitive attributes (Email, SSN, Credit Cards) and apply 1-click compliance masking.
        </p>

        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={4}
          className="w-full p-4 rounded-xl bg-slate-900 border border-sky-500/30 text-xs font-mono text-white focus:outline-none focus:border-sky-400"
        />

        <div className="flex justify-between items-center">
          <button
            onClick={handleRunScan}
            disabled={isScanning}
            className="py-3 px-6 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-mono text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-sky-500/30"
          >
            {isScanning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />}
            <span>RUN PII SECURITY SCAN</span>
          </button>
        </div>
      </div>

      {scanResult && (
        <div className="theme-card p-6 space-y-4 font-mono text-xs animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="font-bold text-white uppercase tracking-wider">GOVERNANCE SCAN RESULT</span>
            <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
              scanResult.isPIIDetected ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
            }`}>
              {scanResult.governanceStatus}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">SANITY-MASKED AGENT PROMPT</span>
            <div className="text-emerald-400 font-mono text-xs break-all font-semibold">
              {scanResult.sanitizedQuery}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
