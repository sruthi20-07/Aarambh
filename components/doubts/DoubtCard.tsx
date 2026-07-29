"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare, MessageCircle, UserX, User, ArrowRight, Sparkles } from "lucide-react";
import { DoubtItem } from "@/app/actions/doubts";

interface DoubtCardProps {
  doubt: DoubtItem;
}

export function DoubtCard({ doubt }: DoubtCardProps) {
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
    <Link
      href={`/doubts/${doubt.id}`}
      className="p-5 sm:p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-xl hover:border-orange-300 transition-all space-y-3 flex flex-col justify-between group cursor-pointer"
    >
      <div className="space-y-2.5">
        {/* Header Metadata */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold tracking-wider text-orange-900 uppercase px-2.5 py-0.5 rounded bg-orange-100 border border-orange-200 font-mono">
              {doubt.subject?.code || doubt.subject?.name || "DEPT"}
            </span>

            {doubt.is_anonymous ? (
              <span className="text-[11px] font-medium text-stone-500 bg-stone-100 px-2 py-0.5 rounded-md inline-flex items-center gap-1 border border-stone-200">
                <UserX className="w-3 h-3 text-stone-400" /> Anonymous
              </span>
            ) : (
              <span className="text-[11px] font-semibold text-stone-600 inline-flex items-center gap-1">
                <User className="w-3 h-3 text-stone-400" /> {doubt.asker_name}
              </span>
            )}
          </div>

          <span className="text-[11px] font-medium text-stone-400">
            {formatTimeAgo(doubt.created_at)}
          </span>
        </div>

        {/* Question Title */}
        <h3 className="text-base font-bold text-stone-900 group-hover:text-[#991b1b] transition-colors leading-snug font-serif">
          {doubt.title}
        </h3>

        {/* Description Snippet */}
        {doubt.description && (
          <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
            {doubt.description}
          </p>
        )}
      </div>

      {/* Footer Answer Pill & CTA */}
      <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-medium">
        <div className="flex items-center gap-1.5 text-stone-700">
          <MessageCircle className="w-4 h-4 text-orange-600" />
          <span className="font-bold">
            {doubt.answers_count} {doubt.answers_count === 1 ? "Answer" : "Answers"}
          </span>
        </div>

        <span className="text-[#991b1b] font-bold text-xs flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
          View Discussion & Answer →
        </span>
      </div>
    </Link>
  );
}
