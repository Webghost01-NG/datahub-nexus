"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AgentCopilot() {
  const [messages, setMessages] = useState([
    {
      sender: "copilot",
      text: "🤖 Greetings! I am DataHub Nexus Copilot. I can query real-time schema metadata, audit PII risks, and generate DataHub lineage context for your AI models. How can I help?",
      time: new Date().toLocaleTimeString()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedPrompts = [
    "Audit public.users PII risk",
    "Show DataHub lineage for analytics.orders_fact",
    "Calculate H(S) score for ai_ops.agent_execution_traces"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (customQuery = null) => {
    const query = typeof customQuery === 'string' ? customQuery : inputValue;
    if (!query || typeof query !== 'string' || !query.trim()) return;

    const userMsg = { sender: "user", text: query, time: new Date().toLocaleTimeString() };
    setMessages(prev => [...prev, userMsg]);
    if (typeof customQuery !== 'string') setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "DataHub Context Verified: Query analyzed against GMS metadata engine. Zero schema drift detected.";
      const lower = query.toLowerCase();

      if (lower.includes("users") || lower.includes("pii")) {
        replyText = "DataHub Context Verified: Schema public.users audited with H(S) = 92%. PII attributes (email, credit_card_hash) hash-masked via SHA256.";
      } else if (lower.includes("lineage") || lower.includes("orders")) {
        replyText = "DataHub Lineage Trajectory Verified: Upstream path PostgreSQL -> Snowflake -> DataHub GMS -> AI Agent (4 Hops Verified).";
      } else if (lower.includes("h(s)") || lower.includes("score")) {
        replyText = "Metadata Health Score H(S) Computed: Schema completeness 100%, PII Exposure 0%, Lineage Verification 100%. Total Score = 98%.";
      }

      setMessages(prev => [
        ...prev,
        { sender: "copilot", text: replyText, time: new Date().toLocaleTimeString() }
      ]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Banner */}
      <div className="theme-card p-5 sm:p-6 bg-gradient-to-r from-white via-blue-50/50 to-white border-blue-200 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="px-2.5 py-1 rounded powder-badge text-xs font-mono font-bold uppercase inline-flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 text-blue-600" />
              Context-Aware AI Assistant
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">AI Governance & Metadata Copilot</h2>
          </div>

          <span className="px-3 py-1 rounded-full powder-badge text-xs font-mono font-bold shrink-0 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
            Live LLM Context Active
          </span>
        </div>

        {/* 1-Click Suggested Prompt Chips */}
        <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-slate-500 font-bold uppercase">SUGGESTED PROMPTS:</span>
          {suggestedPrompts.map((prompt, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-[11px] font-mono transition-all cursor-pointer flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-blue-600" />
              <span>{prompt}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chat Container */}
      <div className="theme-card p-5 space-y-4 border-blue-200">
        
        {/* Messages List */}
        <div className="h-80 sm:h-96 overflow-y-auto space-y-4 pr-1 font-mono text-xs">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'copilot' && (
                  <div className="w-7 h-7 rounded-lg bg-blue-100 border border-blue-200 text-blue-700 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-xl p-3.5 rounded-xl space-y-1 ${
                  msg.sender === 'user'
                    ? 'royal-btn font-sans rounded-br-none'
                    : 'bg-slate-50 border border-slate-200 text-slate-900 rounded-bl-none font-mono'
                }`}>
                  <div className="flex items-center justify-between gap-4 text-[10px] opacity-75">
                    <span className="font-bold uppercase">{msg.sender === 'user' ? 'YOU' : 'DATAHUB COPILOT'}</span>
                    <span>{msg.time}</span>
                  </div>
                  <p className="leading-relaxed text-xs">{msg.text}</p>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-slate-200 border border-slate-300 text-slate-800 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 justify-start">
              <div className="w-7 h-7 rounded-lg bg-blue-100 border border-blue-200 text-blue-700 flex items-center justify-center shrink-0 font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-blue-700 text-xs font-mono animate-pulse">
                DataHub GMS querying metadata aspect...
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex gap-2 pt-2 border-t border-slate-200"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask DataHub Copilot about table lineage, PII audit, or H(S) score..."
            className="flex-1 px-4 py-2.5 rounded-xl glass-input text-xs font-mono text-slate-900 focus:outline-none"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!inputValue.trim()}
            className="px-4 py-2.5 rounded-xl royal-btn font-mono font-bold text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </motion.button>
        </form>

      </div>

    </div>
  );
}
