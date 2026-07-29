"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, LogOut, LayoutDashboard, Calendar, BookOpen, MessageSquare, Award, Briefcase, Bot, Trophy, Menu, X } from "lucide-react";

interface DashboardHeaderProps {
  profile: any;
  unreadCount?: number;
}

export function DashboardHeader({ profile, unreadCount = 0 }: DashboardHeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, isSoon: false },
    { name: "Timetable", href: "/timetable", icon: Calendar, isSoon: false },
    { name: "Notes", href: "/notes", icon: BookOpen, isSoon: false },
    { name: "Doubts", href: "/doubts", icon: MessageSquare, isSoon: false },
    { name: "Clubs", href: "/clubs", icon: Award, isSoon: false },
    { name: "Placements", href: "/placements", icon: Briefcase, isSoon: true },
    { name: "AI Assistant", href: "/ai-assistant", icon: Bot, isSoon: true },
    { name: "Gamification", href: "/gamification", icon: Trophy, isSoon: true },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Left Branding */}
          <Link href="/dashboard" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#991b1b] text-white font-black text-lg flex items-center justify-center shadow-md transform group-hover:scale-105 transition-transform">
              ఆ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-stone-900 tracking-tight font-serif">
                  Aarambh
                </span>
                <span className="text-[10px] font-bold text-[#991b1b] bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  SVECW
                </span>
              </div>
              <p className="text-[10px] text-stone-500 font-medium hidden lg:block">
                Shri Vishnu Engineering College For Women
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? "bg-[#991b1b] text-white shadow-xs"
                      : "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.name}</span>
                  {item.isSoon && (
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full uppercase font-mono font-extrabold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-amber-100 text-amber-900 border border-amber-300"
                      }`}
                    >
                      Soon
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Nav Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notifications Bell */}
            <button
              type="button"
              className="p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#991b1b] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white animate-pulse">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>

            {/* Student Profile Pill */}
            <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-stone-100/80 border border-stone-200 text-xs">
              <div className="w-6 h-6 rounded-lg bg-amber-200 text-amber-900 font-bold flex items-center justify-center text-xs">
                {profile?.full_name?.charAt(0) || "V"}
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-stone-800 leading-tight">
                  {profile?.full_name || "Vishnuite"}
                </span>
                <span className="text-[10px] text-stone-500 font-mono leading-tight">
                  {profile?.roll_number ? `Roll: ${profile.roll_number}` : profile?.branches?.code || "Student"}
                </span>
              </div>
            </div>

            {/* Sign Out Button */}
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 hover:bg-rose-50 hover:text-[#991b1b] text-stone-700 text-xs font-semibold border border-stone-200 transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-stone-200 py-3 space-y-1 animate-in slide-in-from-top-2 duration-200">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                    isActive
                      ? "bg-[#991b1b] text-white shadow-xs"
                      : "text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {item.isSoon && (
                    <span
                      className={`text-[9px] px-2 py-0.5 rounded-full uppercase font-mono font-extrabold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-amber-100 text-amber-900 border border-amber-300"
                      }`}
                    >
                      Phase 2
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
