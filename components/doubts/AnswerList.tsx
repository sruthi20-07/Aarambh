"use client";

import React from "react";
import { CheckCircle2, User, MessageCircle, Clock } from "lucide-react";
import { DoubtAnswer } from "@/app/actions/doubts";

interface AnswerListProps {
  answers: DoubtAnswer[];
}

export function AnswerList({ answers }: AnswerListProps) {
  const formatTimeAgo = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / (1000 * 60));
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffMins < 60) return `${Math.max(1, diffMins)}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays < 7) return `${diffDays}d ago`;
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    } catch {
      return "Recently";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-stone-900 font-serif flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-orange-600" />
          <span>Discussion Answers ({answers.length})</span>
        </h3>
      </div>

      {answers.length > 0 ? (
        <div className="space-y-4">
          {answers.map((ans, idx) => (
            <div
              key={ans.id || idx}
              className={`p-5 sm:p-6 rounded-3xl border transition-all space-y-3 ${
                ans.is_accepted
                  ? "bg-emerald-50/70 border-emerald-300 shadow-md ring-2 ring-emerald-500/20"
                  : "bg-white border-stone-200/80 shadow-sm"
              }`}
            >
              {/* Accepted Solution Badge */}
              {ans.is_accepted && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold tracking-wide uppercase shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Accepted Solution</span>
                </div>
              )}

              {/* Answer Content */}
              <div className="text-sm text-stone-800 leading-relaxed font-medium whitespace-pre-wrap">
                {ans.answer}
              </div>

              {/* Answerer Metadata */}
              <div className="flex items-center justify-between text-xs text-stone-500 pt-3 border-t border-stone-100 font-medium">
                <span className="flex items-center gap-1.5 font-semibold text-stone-700">
                  <User className="w-3.5 h-3.5 text-stone-400" />
                  {ans.answerer_name || "Student Contributor"}
                </span>

                <span className="flex items-center gap-1 text-stone-400 font-mono">
                  <Clock className="w-3 h-3" />
                  {formatTimeAgo(ans.created_at)}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-10 px-4 text-center rounded-3xl bg-white border border-dashed border-stone-300 space-y-2">
          <MessageCircle className="w-8 h-8 text-stone-300 mx-auto" />
          <p className="font-bold text-stone-900 text-sm">No Answers Yet</p>
          <p className="text-xs text-stone-500 max-w-xs mx-auto">
            Be the first Vishnuite to share your insight or solution to this question!
          </p>
        </div>
      )}
    </div>
  );
}
