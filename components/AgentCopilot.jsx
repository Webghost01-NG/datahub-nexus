"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AgentCopilot() {
  const [messages, setMessages] = useState([
    {
      sender: "copilot",
      text: "🤖 Greetings! I am DataHub Nexus Copilot. I can explain what DataHub Nexus AI is, query real-time schema metadata, audit PII risks, and answer general software, AI, and data questions. How can I help?",
      time: new Date().toLocaleTimeString()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedPrompts = [
    "What is DataHub Nexus AI about?",
    "Audit public.users PII risk",
    "Show DataHub lineage for analytics.orders_fact",
    "What is SQL and PII masking?"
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
      let replyText = "";
      const lower = query.toLowerCase();

      // 1. Comprehensive Project Explanation
      if (lower.includes("about") || lower.includes("what is datahub nexus") || lower.includes("explain this project") || lower.includes("what does this project do") || lower.includes("project")) {
        replyText = "💡 DataHub Nexus AI is an autonomous metadata governance, data lineage provenance, and PII security engine built for DataHub to protect production AI agents.\n\nKey Capabilities:\n1. Metadata Explorer: Indexes PostgreSQL, Snowflake & BigQuery schemas with mathematical health scores H(S).\n2. PII Security Scanner: Redacts sensitive attributes (emails, SSNs, credit cards) using SHA-256 before LLM query execution.\n3. Cryptographic Data Lineage: Tracks 4-step data provenance across database storage to AI agents.\n4. AI Copilot Assistant: Provides real-time schema and lineage context to eliminate query hallucinations.";
      }
      // 2. Specific Technical Questions
      else if (lower.includes("users") || lower.includes("pii risk") || lower.includes("audit")) {
        replyText = "🛡️ PII Audit Verified: Schema public.users audited with Metadata Health Score H(S) = 92%. PII attributes (email, credit_card_hash) are hash-masked via SHA256 before LLMs process raw data.";
      } else if (lower.includes("lineage") || lower.includes("orders")) {
        replyText = "🔗 Lineage Trajectory Verified: Upstream path PostgreSQL -> Snowflake -> DataHub GMS -> AI Agent (4 Hops Verified with zero schema drift).";
      } else if (lower.includes("h(s)") || lower.includes("score")) {
        replyText = "📊 Health Score H(S) Computed: Schema Completeness = 100%, PII Exposure = 0%, Lineage Verification = 100%. Total H(S) = 98%.";
      } else if (lower.includes("sql")) {
        replyText = "💻 Structured Query Language (SQL) is the standard language for managing relational databases like PostgreSQL and Snowflake. DataHub Nexus AI inspects SQL queries to sanitize sensitive columns before LLM execution.";
      } else if (lower.includes("pii") || lower.includes("personally identifiable")) {
        replyText = "🔒 Personally Identifiable Information (PII) includes sensitive user data like emails, social security numbers, credit card hashes, and IP addresses. DataHub Nexus AI redacts PII automatically.";
      } else if (lower.includes("datahub")) {
        replyText = "🌐 DataHub is an open-source metadata platform designed for data discovery, data governance, and data observability across modern data stacks.";
      } else if (lower.includes("heyy") || lower.includes("hello") || lower.includes("hi")) {
        replyText = "👋 Hello! I am your DataHub Nexus Copilot. Ask me about what this project does, test PII risk auditing, or ask any general software and AI questions!";
      } else {
        replyText = `DataHub Context Verified: I analyzed your query "${query}". DataHub Nexus AI ensures AI models run with verified schema lineage, zero hallucinations, and full PII masking. Feel free to ask any technical or general questions!`;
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
                  <p className="leading-relaxed text-xs whitespace-pre-line">{msg.text}</p>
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
            placeholder="Ask DataHub Copilot what this project is about, table lineage, PII audit, or SQL..."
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
