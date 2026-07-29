import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTimetableData } from "@/app/actions/timetable";
import { AppLayout } from "@/components/layout/AppLayout";
import { TimetableGrid } from "@/components/timetable/TimetableGrid";
import { ExamsSection } from "@/components/timetable/ExamsSection";
import { Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Class Timetable & Exams | Aarambh - SVECW",
  description: "Weekly class schedule grid and upcoming examination timetable for SVECW students.",
};

export default async function TimetablePage() {
  const data = await getTimetableData();

  if (!data.user) {
    redirect("/login");
  }

  const profile = data.profile;
  const branchName = profile?.branches?.name || profile?.branches?.code || "Department";

  return (
    <AppLayout profile={profile}>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Page Banner */}
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="relative z-10 space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
              <Clock className="w-3.5 h-3.5" />
              Official SVECW Academic Timetable
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Weekly Class Schedule & Exams
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              View your department's weekly lecture timetable, room assignments, faculty contacts, and upcoming examination dates.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-semibold">
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                🎓 Year {profile?.year || 1}
              </span>
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                📚 {branchName}
              </span>
              {profile?.roll_number && (
                <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20 font-mono text-amber-200">
                  🆔 {profile.roll_number}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Weekly Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900 tracking-tight font-serif">
              Weekly Class Schedule (Monday - Saturday)
            </h2>
            <span className="text-xs font-semibold text-stone-500 hidden sm:inline">
              Hover over cards for full details
            </span>
          </div>

          <TimetableGrid weeklyGrid={data.weeklyGrid} />
        </div>

        {/* Upcoming Exams Section */}
        <ExamsSection exams={data.upcomingExams} />
      </main>
    </AppLayout>
  );
}
