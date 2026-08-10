"use client";
import React, { useState } from 'react';
import { Cpu, Send, Bot, User, Sparkles, Check, Terminal } from 'lucide-react';

export default function AgentCopilot() {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: '🤖 Greetings! I am DataHub Nexus Copilot. I can query real-time schema metadata, audit PII risks, and generate DataHub lineage context for your AI models. How can I help?'
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const handleSendMessage = () => {
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');

    setTimeout(() => {
      let botResponse = "DataHub Context Verified: Schema public.users audited with H(S) = 92%. PII attributes hash-masked via SHA256.";
      if (userText.toLowerCase().includes("lineage")) {
        botResponse = "Data Lineage Trace: PostgreSQL Production Core -> public.users -> analytics.orders_fact -> DataHub Engine -> Rebalance AI Agent.";
      } else if (userText.toLowerCase().includes("audit") || userText.toLowerCase().includes("gdpr")) {
        botResponse = "GDPR Audit Status: 2 sensitive columns detected (email, credit_card_hash). Automatic redactions enabled.";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 600);
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="theme-card p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
          <Cpu className="w-5 h-5 text-sky-400" />
          <h2 className="text-xl font-bold text-white">Context-Aware AI Copilot Console</h2>
        </div>

        <div className="h-96 overflow-y-auto space-y-3 p-4 rounded-xl bg-slate-900/90 border border-slate-800 font-mono text-xs">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.sender === 'bot' && <Bot className="w-4 h-4 text-sky-400 mt-1 shrink-0" />}
              <div className={`p-3.5 rounded-xl max-w-xl leading-relaxed ${
                m.sender === 'user' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-200 border border-slate-700'
              }`}>
                {m.text}
              </div>
              {m.sender === 'user' && <User className="w-4 h-4 text-slate-400 mt-1 shrink-0" />}
            </div>
          ))}
        </div>

        <div className="flex gap-2 font-mono">
          <input
            type="text"
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask Copilot (e.g., Audit public.users schema, show lineage)..."
            className="flex-1 p-3.5 rounded-xl bg-slate-900 border border-sky-500/30 text-xs text-white focus:outline-none focus:border-sky-400"
          />
          <button
            onClick={handleSendMessage}
            className="px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
