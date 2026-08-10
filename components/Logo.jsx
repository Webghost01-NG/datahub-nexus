"use client";
import React from 'react';

export default function Logo({ className = "w-6 h-6" }) {
  return (
    <div className="relative flex items-center justify-center">
      <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M20 4L34 12V28L20 36L6 28V12L20 4Z"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-90"
        />
        <path
          d="M20 10L29 15V25L20 30L11 25V15L20 10Z"
          fill="#10B981"
          fillOpacity="0.15"
          stroke="#34D399"
          strokeWidth="1.5"
        />
        <circle cx="20" cy="20" r="3.5" fill="#34D399" className="animate-pulse" />
        <line x1="20" y1="4" x2="20" y2="10" stroke="#10B981" strokeWidth="1.5" />
        <line x1="20" y1="30" x2="20" y2="36" stroke="#10B981" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
