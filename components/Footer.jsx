"use client";
import React from 'react';
import { Database, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 py-6 px-4 sm:px-8 font-mono text-xs text-slate-600 bg-white shadow-sm">
      <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-blue-600" />
          <span className="font-bold text-slate-900">DataHub Nexus AI</span>
          <span>— Built for the Build with DataHub Hackathon</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-blue-700 font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" /> PII Security Engine Active
          </span>
          <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold border border-blue-200 text-[10px]">v1.0</span>
        </div>
      </div>
    </footer>
  );
}
