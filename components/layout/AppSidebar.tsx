"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  MessageSquare,
  Award,
  Briefcase,
  Bot,
  Trophy,
  X,
  Compass,
  GraduationCap,
} from "lucide-react";

interface AppSidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function AppSidebar({ mobileOpen = false, onMobileClose }: AppSidebarProps) {
  const pathname = usePathname();

  const navGroups = [
    {
      label: "Main",
      items: [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, isSoon: false },
      ],
    },
    {
      label: "Academics",
      items: [
        { name: "Timetable", href: "/timetable", icon: Calendar, isSoon: false },
        { name: "Notes & Library", href: "/notes", icon: BookOpen, isSoon: false },
      ],
    },
    {
      label: "Community",
      items: [
        { name: "Doubts & Forum", href: "/doubts", icon: MessageSquare, isSoon: false },
        { name: "Campus Clubs", href: "/clubs", icon: Award, isSoon: false },
      ],
    },
    {
      label: "Career",
      items: [
        { name: "Placements", href: "/placements", icon: Briefcase, isSoon: false },
      ],
    },
    {
      label: "Growth",
      items: [
        { name: "AI Assistant", href: "/ai-assistant", icon: Bot, isSoon: false },
        { name: "Gamification", href: "/gamification", icon: Trophy, isSoon: false },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-stone-200/80 w-64 shadow-xs">
      {/* Brand Header */}
      <div className="p-6 border-b border-stone-100 flex items-center justify-between">
        <Link href="/dashboard" onClick={onMobileClose} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#991b1b] text-white font-black text-xl flex items-center justify-center shadow-md transform group-hover:scale-105 transition-transform">
            ఆ
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg text-stone-900 tracking-tight font-serif">
                Aarambh
              </span>
              <span className="text-[9px] font-bold text-[#991b1b] bg-rose-50 border border-rose-200 px-1.5 py-0.2 rounded-full uppercase tracking-wider">
                SVECW
              </span>
            </div>
            <p className="text-[10px] text-stone-500 font-medium">
              Campus Operating System
            </p>
          </div>
        </Link>

        {/* Mobile Close Button */}
        {onMobileClose && (
          <button
            type="button"
            onClick={onMobileClose}
            className="xl:hidden p-1.5 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Group Links */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 scrollbar-none">
        {navGroups.map((group) => (
          <div key={group.label} className="space-y-1.5">
            <h4 className="px-3 text-[10px] font-extrabold uppercase tracking-widest text-stone-400">
              {group.label}
            </h4>

            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onMobileClose}
                    className={`px-3 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-between group ${
                      isActive
                        ? "bg-[#991b1b] text-white shadow-md shadow-rose-950/10"
                        : "text-stone-700 hover:bg-[#faf6ef] hover:text-[#991b1b]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? "text-white" : "text-stone-400 group-hover:text-[#991b1b]"}`} />
                      <span>{item.name}</span>
                    </div>

                    {item.isSoon && (
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-extrabold uppercase ${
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
            </div>
          </div>
        ))}
      </div>

      {/* Footer Campus Card */}
      <div className="p-4 border-t border-stone-100 bg-[#faf6ef]/70">
        <div className="p-3 rounded-2xl bg-white border border-stone-200/80 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center shrink-0">
            <GraduationCap className="w-4 h-4 text-[#991b1b]" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-stone-800 truncate">SVECW Bhimavaram</p>
            <p className="text-[10px] text-stone-500 font-medium truncate">Women in Tech</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Fixed Sidebar */}
      <aside className="hidden xl:block fixed left-0 top-0 bottom-0 z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Out Drawer Overlay */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
            onClick={onMobileClose}
          />
          <div className="relative z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
