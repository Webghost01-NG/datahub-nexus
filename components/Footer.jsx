"use client";
import React from 'react';
import { Database, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-sky-500/20 py-8 px-4 sm:px-8 font-mono text-xs text-slate-400 bg-[#090d16]">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-sky-400" />
          <span className="font-bold text-white">DataHub Nexus AI</span>
          <span>— Built for the Build with DataHub Hackathon</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-emerald-400 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" /> PII Security Engine Active
          </span>
          <span>v0.12.0</span>
        </div>
      </div>
    </footer>
  );
}
