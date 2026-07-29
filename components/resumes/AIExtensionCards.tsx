"use client";

import React from "react";
import { Sparkles, Lock, Bot, Gauge, FileCheck } from "lucide-react";

export function AIExtensionCards() {
  return (
    <div className="space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>AI Placement Extensions (Coming Soon)</span>
        </h3>
        <span className="text-[10px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
          Module Preview
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: AI Resume Review */}
        <div className="p-5 rounded-3xl bg-white border border-stone-200/80 shadow-md space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-500 border border-stone-200">
              <Lock className="w-3 h-3 text-stone-400" /> Locked
            </span>
          </div>

          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-stone-900 font-serif">
              AI Resume Review
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed font-medium">
              Automated feedback on bullet points, action verbs, impact numbers, and formatting mistakes.
            </p>
          </div>
        </div>

        {/* Card 2: ATS Match Score */}
        <div className="p-5 rounded-3xl bg-white border border-stone-200/80 shadow-md space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Gauge className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-500 border border-stone-200">
              <Lock className="w-3 h-3 text-stone-400" /> Locked
            </span>
          </div>

          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-stone-900 font-serif">
              Company ATS Match Score
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed font-medium">
              Compare your resume against specific company Job Descriptions (e.g. TCS, Infosys, Google) to find keyword gaps.
            </p>
          </div>
        </div>

        {/* Card 3: AI Formatting Suggestions */}
        <div className="p-5 rounded-3xl bg-white border border-stone-200/80 shadow-md space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
              <FileCheck className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-500 border border-stone-200">
              <Lock className="w-3 h-3 text-stone-400" /> Locked
            </span>
          </div>

          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-stone-900 font-serif">
              Resume Suggestions
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed font-medium">
              Smart recommendations tailored to your branch (CSE, ECE, IT, EEE) and current year of study.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
