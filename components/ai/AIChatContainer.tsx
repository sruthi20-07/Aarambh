"use client";

import React, { useState } from "react";
import { Bot, Send, User, Loader2, Sparkles, AlertCircle, HelpCircle, Key } from "lucide-react";
import { askAIAssistant } from "@/app/actions/ai";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

function formatTimeString(dateInput?: Date | string | number): string {
  const d = dateInput ? new Date(dateInput) : new Date();
  let hours = d.getHours();
  const minutes = d.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12;
  const strMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
  return `${hours}:${strMinutes} ${ampm}`;
}

export function AIChatContainer() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Namaste! I am your Aarambh SVECW AI Study Assistant. Ask me any engineering concept, DBMS query, code explanation, or exam prep topic!",
      timestamp: "10:00 AM",
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKeyError, setApiKeyError] = useState<string | null>(null);

  const samplePrompts = [
    "Explain DBMS 3NF Normalization with an example",
    "What is the difference between Process and Thread in OS?",
    "Explain B+ Tree Indexing in Database Management",
    "How does TCP 3-Way Handshake work in Computer Networks?",
  ];

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || inputPrompt).trim();
    if (!query || loading) return;

    setApiKeyError(null);

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: query,
      timestamp: formatTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputPrompt("");
    setLoading(true);

    const res = await askAIAssistant(query);
    setLoading(false);

    if (res.apiKeyMissing) {
      setApiKeyError(res.error || "Missing GEMINI_API_KEY in .env.local");
      return;
    }

    if (!res.success || !res.answer) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: `⚠️ Error: ${res.error || "Could not generate response. Please try again."}`,
          timestamp: formatTimeString(),
        },
      ]);
      return;
    }

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: res.answer,
      timestamp: formatTimeString(),
    };

    setMessages((prev) => [...prev, aiMsg]);
  };

  return (
    <div className="space-y-6">
      {/* Missing API Key Banner */}
      {apiKeyError && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-medium space-y-2 shadow-xs">
          <div className="flex items-center gap-2 font-bold text-amber-950 text-sm">
            <Key className="w-4 h-4 text-amber-700" />
            <span>AI API Key Configuration Required</span>
          </div>
          <p className="leading-relaxed">
            To enable real AI responses, add your Gemini or OpenAI API key to your project's <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono font-bold text-amber-950">.env.local</code> file:
          </p>
          <div className="bg-white/80 p-2.5 rounded-xl border border-amber-200 font-mono text-[11px] text-amber-950">
            GEMINI_API_KEY=your_gemini_api_key_here
          </div>
          <p className="text-[11px] text-amber-800">
            Get a free key from <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" className="underline font-bold hover:text-amber-950">Google AI Studio</a>.
          </p>
        </div>
      )}

      {/* Main Chat Interface */}
      <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xl overflow-hidden flex flex-col h-[650px]">
        {/* Chat Header */}
        <div className="bg-[#991b1b] text-white p-4 sm:p-5 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 text-amber-300 flex items-center justify-center font-bold border border-white/15">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg font-serif tracking-tight text-white flex items-center gap-2">
                <span>Aarambh AI Assistant</span>
                <span className="text-[10px] font-mono font-extrabold bg-amber-300 text-rose-950 px-2 py-0.5 rounded-full uppercase">
                  v2.0 Flash
                </span>
              </h3>
              <p className="text-xs text-rose-100/90 font-medium">
                Shri Vishnu Engineering College For Women Academic Mentor
              </p>
            </div>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#faf6ef]/50">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                <div
                  className={`w-8 h-8 rounded-2xl flex items-center justify-center text-xs font-bold shrink-0 border ${
                    isUser
                      ? "bg-[#991b1b] text-white border-rose-900"
                      : "bg-amber-100 text-amber-900 border-amber-300 font-serif"
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-[#991b1b]" />}
                </div>

                <div
                  className={`p-4 rounded-3xl text-xs sm:text-sm leading-relaxed space-y-1 shadow-xs border ${
                    isUser
                      ? "bg-[#991b1b] text-white border-rose-900 rounded-tr-none"
                      : "bg-white text-stone-800 border-stone-200/80 rounded-tl-none font-medium"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  <span
                    className={`text-[10px] font-mono block text-right pt-1 ${
                      isUser ? "text-rose-200" : "text-stone-400"
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-3 max-w-xs mr-auto">
              <div className="w-8 h-8 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 border border-amber-300">
                <Bot className="w-4 h-4 text-[#991b1b]" />
              </div>
              <div className="p-3.5 rounded-3xl rounded-tl-none bg-white border border-stone-200 text-stone-600 text-xs font-bold flex items-center gap-2 shadow-2xs">
                <Loader2 className="w-4 h-4 animate-spin text-[#991b1b]" />
                <span>Generating academic answer...</span>
              </div>
            </div>
          )}
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 py-2.5 bg-stone-50 border-t border-stone-200/80 overflow-x-auto flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-bold text-stone-500 font-serif flex items-center gap-1 shrink-0">
            <Sparkles className="w-3 h-3 text-amber-600" />
            Quick Prompts:
          </span>
          {samplePrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(prompt)}
              disabled={loading}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 border border-stone-200 text-stone-700 hover:text-[#991b1b] hover:border-rose-200 text-[11px] font-medium whitespace-nowrap transition shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <div className="p-4 bg-white border-t border-stone-200/80">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder="Ask Aarambh AI your engineering question..."
              className="flex-1 px-4 py-3 rounded-2xl bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-xs sm:text-sm text-stone-900"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !inputPrompt.trim()}
              className="px-5 py-3 rounded-2xl bg-[#991b1b] hover:bg-[#7f1d1d] active:bg-[#651717] text-white text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-50 shadow-md shadow-rose-950/20"
            >
              <span>Ask AI</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
