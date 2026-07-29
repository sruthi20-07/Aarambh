"use client";

import React, { useState } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { AppHeader } from "@/components/layout/AppHeader";

interface AppLayoutProps {
  children: React.ReactNode;
  profile: any;
  unreadCount?: number;
}

export function AppLayout({ children, profile, unreadCount = 0 }: AppLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#faf6ef] text-stone-900 font-sans selection:bg-amber-200">
      {/* Left Persistent Sidebar */}
      <AppSidebar
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
      />

      {/* Main Area Offset for Sidebar */}
      <div className="xl:pl-64 flex flex-col min-h-screen">
        {/* Minimal Header */}
        <AppHeader
          profile={profile}
          unreadCount={unreadCount}
          onMobileMenuToggle={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        />

        {/* Page Content */}
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
