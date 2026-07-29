"use client";

import React from "react";
import { Sparkles, BookOpen, MessageSquare, Award, Briefcase, GraduationCap } from "lucide-react";
import { StudentProfile } from "@/app/actions/dashboard";

interface QuickStatsBannerProps {
  profile: StudentProfile | null;
}

export function QuickStatsBanner({ profile }: QuickStatsBannerProps) {
  const firstName = profile?.full_name?.split(" ")[0] || "Vishnuite";

  return (
    <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 xl:p-10 overflow-hidden shadow-xl border border-rose-900/30">
      {/* Decorative background effects */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-rose-400/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-4 max-w-3xl">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
          <Sparkles className="w-3.5 h-3.5" />
          Shri Vishnu Engineering College For Women • Bhimavaram
        </div>

        {/* Greeting Heading */}
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight font-serif text-white">
            Namaste, {firstName}! 🙏
          </h1>
          <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
            Here's your live campus snapshot for today at SVECW.
          </p>
        </div>

        {/* Badges bar */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-semibold">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 text-white">
            <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
            <span>Year {profile?.year || 1}</span>
          </div>

          {profile?.branch_name || profile?.branch_code ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 text-white">
              <BookOpen className="w-3.5 h-3.5 text-rose-300" />
              <span>Dept: {profile.branch_code || profile.branch_name}</span>
            </div>
          ) : null}

          {profile?.roll_number ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 font-mono text-amber-200">
              <span>Roll: {profile.roll_number}</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
