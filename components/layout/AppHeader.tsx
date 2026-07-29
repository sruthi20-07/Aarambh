"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, LogOut, Menu, Loader2 } from "lucide-react";
import { signOutUser } from "@/app/actions/auth";

interface AppHeaderProps {
  profile: any;
  unreadCount?: number;
  onMobileMenuToggle: () => void;
}

export function AppHeader({ profile, unreadCount = 0, onMobileMenuToggle }: AppHeaderProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setLogoutError(null);
    try {
      const res = await signOutUser();
      if (res.success) {
        router.push("/login");
        router.refresh();
      } else {
        setLogoutError(res.error || "Failed to sign out. Please try again.");
        setIsLoggingOut(false);
      }
    } catch (err: any) {
      setLogoutError(err.message || "An unexpected error occurred while signing out.");
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      {/* Left Branding & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMobileMenuToggle}
          className="xl:hidden p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition"
          aria-label="Toggle Sidebar Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Minimal Header Branding */}
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#991b1b] text-white font-extrabold text-base flex items-center justify-center shadow-xs">
            ఆ
          </div>
          <div>
            <span className="font-extrabold text-base text-stone-900 tracking-tight font-serif">
              Aarambh
            </span>
            <span className="text-[9px] font-bold text-[#991b1b] bg-rose-50 border border-rose-200 px-1.5 py-0.2 rounded-full uppercase ml-1.5">
              SVECW
            </span>
          </div>
        </Link>
      </div>

      {/* Right Actions */}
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
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 hover:bg-rose-50 hover:text-[#991b1b] text-stone-700 text-xs font-semibold border border-stone-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoggingOut ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#991b1b]" />
          ) : (
            <LogOut className="w-3.5 h-3.5" />
          )}
          <span className="hidden sm:inline">
            {isLoggingOut ? "Signing Out..." : "Sign Out"}
          </span>
        </button>
      </div>
      {logoutError && (
        <div className="absolute top-18 right-4 bg-rose-50 border border-rose-200 text-rose-800 text-xs px-3 py-2 rounded-xl shadow-md">
          {logoutError}
        </div>
      )}
    </header>
  );
}
