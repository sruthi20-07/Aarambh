"use client";

import React from "react";
import { Trophy, Medal, Award, User, Sparkles } from "lucide-react";
import { LeaderboardUser } from "@/app/actions/gamification";

interface LeaderboardTableProps {
  leaderboard: LeaderboardUser[];
  currentUserId?: string;
}

export function LeaderboardTable({ leaderboard, currentUserId }: LeaderboardTableProps) {
  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          icon: Trophy,
          bg: "bg-amber-100 text-amber-900 border-amber-300 ring-2 ring-amber-400/30",
          label: "🥇 1st Place",
        };
      case 2:
        return {
          icon: Medal,
          bg: "bg-slate-100 text-slate-900 border-slate-300 ring-2 ring-slate-400/30",
          label: "🥈 2nd Place",
        };
      case 3:
        return {
          icon: Award,
          bg: "bg-amber-700/10 text-amber-900 border-amber-600/30 ring-2 ring-amber-600/20",
          label: "🥉 3rd Place",
        };
      default:
        return {
          icon: User,
          bg: "bg-stone-100 text-stone-700 border-stone-200",
          label: `#${rank}`,
        };
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-md space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-stone-100">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-stone-900 font-serif">
              SVECW Top 10 Student Leaderboard
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              Rankings based on peer doubts answered & study resources uploaded
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-rose-900 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
          Live Rankings
        </span>
      </div>

      {leaderboard.length > 0 ? (
        <div className="space-y-3">
          {leaderboard.map((student) => {
            const badge = getRankBadge(student.rank);
            const isCurrentUser = student.id === currentUserId;

            return (
              <div
                key={student.id}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  isCurrentUser
                    ? "bg-rose-50/80 border-[#991b1b] shadow-xs ring-2 ring-[#991b1b]/15"
                    : student.rank <= 3
                    ? "bg-[#faf6ef] border-stone-200/90 shadow-2xs"
                    : "bg-white border-stone-200/70"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Rank Badge */}
                  <div
                    className={`w-10 h-10 rounded-2xl border flex items-center justify-center text-xs font-extrabold font-mono shrink-0 shadow-2xs ${badge.bg}`}
                  >
                    {student.rank <= 3 ? student.rank : `#${student.rank}`}
                  </div>

                  {/* Student Details */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-stone-900 truncate">
                        {student.full_name}
                      </h3>
                      {isCurrentUser && (
                        <span className="text-[10px] font-extrabold text-[#991b1b] bg-white px-2 py-0.2 rounded border border-rose-200 uppercase font-mono">
                          You
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-stone-500 font-medium pt-0.5">
                      <span className="text-[10px] font-mono font-bold text-stone-700 bg-stone-100 px-2 py-0.2 rounded border border-stone-200">
                        {student.branch_code}
                      </span>
                      {student.roll_number && (
                        <span className="text-stone-400 font-mono text-[11px]">
                          ({student.roll_number})
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Points Counter Badge */}
                <div className="text-right shrink-0">
                  <span className="text-base font-extrabold text-[#991b1b] font-serif block">
                    {student.points} pts
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-8 text-center bg-[#faf6ef] rounded-2xl border border-dashed border-stone-300 space-y-1">
          <Trophy className="w-6 h-6 text-stone-400 mx-auto" />
          <p className="text-xs font-bold text-stone-700">No Leaderboard Data Yet</p>
        </div>
      )}
    </div>
  );
}
