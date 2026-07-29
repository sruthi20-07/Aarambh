import { Metadata } from "next";
import { AppLayout } from "@/components/layout/AppLayout";
import { AIChatContainer } from "@/components/ai/AIChatContainer";
import { Bot, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Study Assistant | Aarambh - SVECW",
  description: "Ask academic queries, code concepts, and exam prep questions to Aarambh AI.",
};

export default function AIAssistantPage() {
  return (
    <AppLayout profile={null}>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner Header */}
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 space-y-4">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

          <div className="relative z-10 space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
              <Bot className="w-3.5 h-3.5" />
              SVECW Academic AI Tutor
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white flex items-center gap-2">
              SVECW AI Study Assistant
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Ask core engineering questions, code explanations, DBMS normalization concepts, and exam prep guidance 24/7.
            </p>
          </div>
        </div>

        {/* AI Chat Container */}
        <AIChatContainer />
      </main>
    </AppLayout>
  );
}
