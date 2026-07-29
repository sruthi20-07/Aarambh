"use client";

import React from "react";
import { Trophy, Star, Sparkles, BookOpen, MessageSquare } from "lucide-react";

interface UserPointsCardProps {
  points: number;
  rank: number;
  userName: string;
}

export function UserPointsCard({ points, rank, userName }: UserPointsCardProps) {
  return (
    <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 space-y-6">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
        {/* Left Info */}
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
            <Trophy className="w-3.5 h-3.5" />
            SVECW Academic Karma & XP Points
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
            {userName}'s Campus Points
          </h1>

          <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
            Earn points by actively participating on Aarambh — answer peer doubts (+10 pts) and upload study materials (+5 pts).
          </p>
        </div>

        {/* Right Stats Badge */}
        <div className="flex items-center gap-4 bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-lg">
          <div className="text-center px-3 border-r border-white/20">
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-serif block">
              {points}
            </span>
            <span className="text-[10px] uppercase font-bold text-amber-100/80 tracking-wider">
              Total Points
            </span>
          </div>

          <div className="text-center px-3">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-serif block">
              #{rank > 0 ? rank : "—"}
            </span>
            <span className="text-[10px] uppercase font-bold text-amber-100/80 tracking-wider">
              Campus Rank
            </span>
          </div>
        </div>
      </div>

      {/* Point Rules Footer */}
      <div className="relative z-10 pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-amber-100/90 font-medium">
        <div className="flex items-center gap-2 bg-white/10 p-2.5 rounded-xl border border-white/15">
          <MessageSquare className="w-4 h-4 text-amber-300 shrink-0" />
          <span>Post a Doubt Answer: <strong>+10 Points</strong></span>
        </div>
        <div className="flex items-center gap-2 bg-white/10 p-2.5 rounded-xl border border-white/15">
          <BookOpen className="w-4 h-4 text-rose-300 shrink-0" />
          <span>Upload Study Material: <strong>+5 Points</strong></span>
        </div>
      </div>
    </div>
  );
}
