"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare, MessageCircle, Plus, ArrowRight, UserX, Sparkles } from "lucide-react";
import { DoubtEntry } from "@/app/actions/dashboard";

interface RecentDoubtsWidgetProps {
  doubts: DoubtEntry[];
}

export function RecentDoubtsWidget({ doubts }: RecentDoubtsWidgetProps) {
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
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-xl shadow-stone-200/50 space-y-5 h-full flex flex-col justify-between">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-stone-900 font-serif tracking-tight">
                Peer Doubts Forum
              </h2>
              <p className="text-xs text-stone-500 font-medium">
                3 Most Recent Branch Questions
              </p>
            </div>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#991b1b] bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-xl border border-rose-200 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Ask Doubt</span>
          </button>
        </div>

        {/* Doubts List */}
        {doubts.length > 0 ? (
          <div className="space-y-3">
            {doubts.map((doubt, idx) => (
              <div
                key={doubt.id || idx}
                className="p-4 rounded-2xl bg-[#faf6ef] border border-stone-200/80 hover:border-orange-300 transition-all space-y-2 group cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold tracking-wider text-orange-900 uppercase px-2 py-0.5 rounded bg-orange-100 border border-orange-200 font-mono">
                      {doubt.subject_code || doubt.subject_name || "DEPT"}
                    </span>
                    {doubt.is_anonymous && (
                      <span className="text-[10px] font-medium text-stone-500 bg-stone-200/60 px-1.5 py-0.5 rounded inline-flex items-center gap-1">
                        <UserX className="w-3 h-3" /> Anonymous
                      </span>
                    )}
                  </div>

                  <span className="text-[11px] font-medium text-stone-400">
                    {formatTimeAgo(doubt.created_at)}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-stone-900 group-hover:text-[#991b1b] transition-colors leading-snug line-clamp-2">
                  {doubt.title}
                </h3>

                {/* Footer Answer Pill */}
                <div className="flex items-center justify-between text-xs pt-1 border-t border-stone-200/60 font-medium">
                  <div className="flex items-center gap-1.5 text-stone-600">
                    <MessageCircle className="w-3.5 h-3.5 text-orange-700" />
                    <span>
                      {doubt.answers_count || 0} {doubt.answers_count === 1 ? "Answer" : "Answers"}
                    </span>
                  </div>
                  <span className="text-[#991b1b] font-bold text-xs flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    View Discussion →
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-10 px-4 text-center rounded-2xl bg-[#faf6ef] border border-dashed border-stone-300/80 space-y-3 my-auto">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-800 mx-auto flex items-center justify-center shadow-xs">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-xs mx-auto">
              <p className="font-bold text-stone-900 text-sm">No Doubts Posted Yet</p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Be the first Vishnuite in your branch to post a doubt or question for your peers!
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-[#991b1b] hover:bg-[#7f1d1d] px-4 py-2 rounded-xl shadow-md transition mt-2"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Post the First Question</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="pt-2 text-[11px] text-stone-400 font-medium text-center border-t border-stone-100">
        SVECW Peer & Senior Mentorship Community
      </div>
    </div>
  );
}
