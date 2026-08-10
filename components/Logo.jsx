"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function Logo({ className = "w-7 h-7" }) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer Rotating Cyber Ring */}
      <motion.svg 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className={className} 
        viewBox="0 0 44 44" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle 
          cx="22" 
          cy="22" 
          r="19" 
          stroke="url(#royalGradient)" 
          strokeWidth="2.5" 
          strokeDasharray="4 3" 
        />
        <defs>
          <linearGradient id="royalGradient" x1="0" y1="0" x2="44" y2="44">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="50%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Inner Glowing Hexagon Core */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg className="w-5 h-5 sm:w-5.5 sm:h-5.5" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M15 2L26 8V22L15 28L4 22V8L15 2Z"
            fill="url(#coreGradient)"
            stroke="#2563EB"
            strokeWidth="2"
          />
          <circle cx="15" cy="15" r="4" fill="#FFFFFF" />
          <path d="M15 6L15 11M15 19L15 24M6 15L11 15M19 15L24 15" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
          <defs>
            <linearGradient id="coreGradient" x1="4" y1="2" x2="26" y2="28">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Center Pulse Glow */}
      <motion.div 
        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_12px_#3B82F6]"
      />
    </div>
  );
}
