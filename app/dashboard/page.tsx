import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getDashboardData } from "@/app/actions/dashboard";
import { AppLayout } from "@/components/layout/AppLayout";
import { QuickStatsBanner } from "@/components/dashboard/QuickStatsBanner";
import { TimetableWidget } from "@/components/dashboard/TimetableWidget";
import { UpcomingExamsWidget } from "@/components/dashboard/UpcomingExamsWidget";
import { RecentDoubtsWidget } from "@/components/dashboard/RecentDoubtsWidget";
import { BookOpen, MessageSquare, Award, Briefcase } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Aarambh - SVECW Campus Portal",
  description: "Your SVECW student dashboard for academics, doubts, clubs, and placements.",
};

export default async function DashboardPage() {
  const data = await getDashboardData();

  if (!data.user) {
    redirect("/login");
  }

  return (
    <AppLayout profile={data.profile} unreadCount={data.unreadNotificationsCount}>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Student Greeting Banner */}
        <QuickStatsBanner profile={data.profile} />

        {/* 3 Core Widgets Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Today's Schedule */}
          <TimetableWidget classes={data.todayClasses} />

          {/* Upcoming Exams (Next 14 Days) */}
          <UpcomingExamsWidget exams={data.upcomingExams} />

          {/* Recent Doubts */}
          <RecentDoubtsWidget doubts={data.recentDoubts} />
        </div>

        {/* Campus Ecosystem Navigation */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900 tracking-tight font-serif">
              Campus Platform Modules
            </h2>
            <span className="text-xs font-semibold text-stone-500">
              Aarambh SVECW Ecosystem
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Academics Card */}
            <Link
              href="/notes"
              className="p-5 rounded-2xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-2.5 group cursor-pointer block"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#991b1b] flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900">Academics & Notes</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Browse department syllabus, lecture notes, timetable entries, and PYQs.
              </p>
              <div className="text-xs font-bold text-[#991b1b] pt-1">
                Explore Notes →
              </div>
            </Link>

            {/* Doubts & Mentorship */}
            <Link
              href="/doubts"
              className="p-5 rounded-2xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-2.5 group cursor-pointer block"
            >
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-[#991b1b] flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900">Doubts & Forum</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Ask anonymous coding queries or seek direction from senior Vishnuites.
              </p>
              <div className="text-xs font-bold text-[#991b1b] pt-1">
                Ask a Doubt →
              </div>
            </Link>

            {/* Clubs & Activities */}
            <Link
              href="/clubs"
              className="p-5 rounded-2xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-2.5 group cursor-pointer block"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900">SVECW Clubs</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Discover technical clubs, hackathons, and campus event updates.
              </p>
              <div className="text-xs font-bold text-orange-800 pt-1">
                View Campus Clubs →
              </div>
            </Link>

            {/* Placements */}
            <Link
              href="/placements"
              className="p-5 rounded-2xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-2.5 group cursor-pointer block"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900">Placements & Drives</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Track ongoing placement drives, interview blogs, and preparation kits.
              </p>
              <div className="text-xs font-bold text-emerald-800 pt-1">
                Check Drives →
              </div>
            </Link>
          </div>
        </div>
      </main>
    </AppLayout>
  );
}
