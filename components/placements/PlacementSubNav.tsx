"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Building2,
  FileText,
  BookOpen,
  FolderGit2,
  Users,
  Video,
} from "lucide-react";

export function PlacementSubNav() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/placements", icon: Briefcase },
    { name: "Companies", href: "/placements/companies", icon: Building2 },
    { name: "Experiences", href: "/placements/experiences", icon: FileText },
    { name: "Resume Hub", href: "/placements/resume-hub", icon: FolderGit2 },
    { name: "Resources", href: "/placements/resources", icon: BookOpen },
    { name: "Referral Board", href: "/placements/referrals", icon: Users },
    { name: "Mock Interviews", href: "/placements/mock-interviews", icon: Video },
  ];

  return (
    <div className="bg-white border-b border-stone-200/80 sticky top-16 z-20 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 overflow-x-auto py-2 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/placements"
                ? pathname === "/placements"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
                  isActive
                    ? "bg-[#991b1b] text-white shadow-xs"
                    : "text-stone-600 hover:bg-[#faf6ef] hover:text-[#991b1b]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-stone-400"}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
