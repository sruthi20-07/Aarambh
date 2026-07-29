"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, BookOpen, GraduationCap, Users, ShieldCheck, Compass } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  return (
    <div className="min-h-screen w-full flex bg-[#faf6ef] text-stone-900 font-sans selection:bg-amber-200 selection:text-stone-900">
      {/* Left Column: SVECW Editorial Campus Panel (Hidden on mobile, 45% width on desktop) */}
      <div className="hidden lg:flex lg:w-[46%] xl:w-[42%] flex-col justify-between p-10 xl:p-14 bg-[#991b1b] text-white relative overflow-hidden border-r border-amber-900/20 shadow-2xl">
        {/* Subtle decorative background pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        {/* Decorative background glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-rose-400/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top Campus Header Badge */}
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wider text-amber-200 uppercase">
            <Compass className="w-3.5 h-3.5 text-amber-300" />
            SVECW Bhimavaram • Women in Tech
          </div>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-stone-950 font-black text-xl flex items-center justify-center shadow-lg transform -rotate-2">
              ఆ
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight font-serif text-white">
                Aarambh <span className="text-amber-300 text-xl font-normal tracking-normal italic">/ ఆరంభం</span>
              </h1>
              <p className="text-xs text-amber-100/80 font-medium">
                The Campus Operating System for Vishnuites
              </p>
            </div>
          </div>
        </div>

        {/* Middle Highlights - Asymmetric Campus Cards */}
        <div className="relative z-10 my-8 space-y-4">
          <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 shadow-xl hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-0.5">
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-amber-400/20 text-amber-300 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-sm text-white">Curated Academics & Timetables</h3>
                <p className="text-xs text-stone-200/90 leading-relaxed">
                  Branch-specific syllabus notes, previous semester exam papers, and live timetable updates designed specifically for SVECW students.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 shadow-xl hover:bg-white/15 transition-all duration-300 transform translate-x-2 hover:translate-x-1">
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-rose-400/20 text-rose-300 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-sm text-white">Anonymous Doubts & Mentorship</h3>
                <p className="text-xs text-stone-200/90 leading-relaxed">
                  Clear technical queries, seek career direction from senior Vishnuites, and collaborate on batch projects without hesitation.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 shadow-xl hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-0.5">
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-orange-400/20 text-orange-300 shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-sm text-white">Verified Student Access</h3>
                <p className="text-xs text-stone-200/90 leading-relaxed">
                  Secured exclusively for SVECW roll numbers to build an authentic, safe, and empowering women-in-engineering space.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Campus Quote / Footer */}
        <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-amber-200/90 font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span>Shri Vishnu Engineering College For Women</span>
          </div>
          <span className="text-amber-300/80">West Godavari, AP</span>
        </div>
      </div>

      {/* Right Column: Form Area */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-16 overflow-y-auto max-w-2xl mx-auto w-full">
        {/* Mobile Header Branding */}
        <div className="lg:hidden flex items-center justify-between mb-8 pb-4 border-b border-amber-900/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#991b1b] text-white font-extrabold text-lg flex items-center justify-center shadow-md">
              ఆ
            </div>
            <div>
              <span className="font-bold text-lg text-stone-900 tracking-tight">Aarambh</span>
              <span className="text-xs text-stone-500 block">SVECW Bhimavaram</span>
            </div>
          </div>
          <span className="text-xs font-semibold text-[#991b1b] bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full">
            Campus Portal
          </span>
        </div>

        <div className="my-auto py-4">
          {/* Custom Asymmetric Segmented Switcher for Login / Signup */}
          <div className="w-full max-w-sm mx-auto mb-8 p-1.5 bg-stone-200/80 rounded-2xl flex items-center gap-1 shadow-inner border border-stone-300/60">
            <Link
              href="/login"
              className={`flex-1 py-2.5 text-center text-sm font-semibold rounded-xl transition-all duration-200 ${
                isLogin
                  ? "bg-white text-[#991b1b] shadow-md border border-stone-200"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className={`flex-1 py-2.5 text-center text-sm font-semibold rounded-xl transition-all duration-200 ${
                !isLogin
                  ? "bg-[#991b1b] text-white shadow-md"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              Create Account
            </Link>
          </div>

          {/* Form Content Wrapper */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl shadow-stone-200/70 border border-stone-200/80 transition-all duration-300">
            {children}
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-8 text-center text-xs text-stone-500 font-medium">
          <p>© {new Date().getFullYear()} Aarambh Platform • Designed for SVECW Students</p>
        </div>
      </div>
    </div>
  );
}
