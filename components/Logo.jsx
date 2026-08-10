"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function Logo({ className = "w-6 h-6" }) {
  return (
    <div className="relative flex items-center justify-center">
      <motion.svg 
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className={className} 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20 4L34 12V28L20 36L6 28V12L20 4Z"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 9L30 14.5V25.5L20 31L10 25.5V14.5L20 9Z"
          fill="#3B82F6"
          fillOpacity="0.15"
          stroke="#60A5FA"
          strokeWidth="1.5"
        />
      </motion.svg>
      <motion.div 
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-2 h-2 rounded-full bg-[#2563EB] shadow-[0_0_8px_#3B82F6]"
      />
    </div>
  );
}
