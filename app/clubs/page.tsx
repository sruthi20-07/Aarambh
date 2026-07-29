import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getClubsData } from "@/app/actions/clubs";
import { AppLayout } from "@/components/layout/AppLayout";
import { ClubCard } from "@/components/clubs/ClubCard";
import { Award, Code } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Campus Clubs Directory | Aarambh - SVECW",
  description: "Discover technical and non-technical student organizations, hackathons, and activities at SVECW.",
};

export default async function ClubsPage() {
  const data = await getClubsData();

  if (!data.user) {
    redirect("/login");
  }

  const profile = data.profile;
  const clubs = data.clubs;

  const techClubs = clubs.filter((c) => c.category === "technical");
  const nonTechClubs = clubs.filter((c) => c.category !== "technical");

  return (
    <AppLayout profile={profile}>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Page Banner */}
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="relative z-10 space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
              <Award className="w-3.5 h-3.5" />
              SVECW Student Organizations & Leadership
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Campus Clubs & Student Bodies
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Explore technical societies, coding clubs, cultural forums, and student chapters at Shri Vishnu Engineering College For Women. Join teams and drive campus innovation!
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold">
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                🚀 {clubs.length} Active Campus Bodies
              </span>
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                🔥 {clubs.filter((c) => c.is_recruiting).length} Currently Recruiting
              </span>
            </div>
          </div>
        </div>

        {/* Technical Clubs Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
              <Code className="w-5 h-5 text-purple-700" />
              <span>Technical Societies & Coding Chapters ({techClubs.length})</span>
            </h2>
          </div>

          {techClubs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {techClubs.map((club) => (
                <ClubCard key={club.id} club={club} />
              ))}
            </div>
          ) : (
            <div className="py-8 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-1">
              <p className="text-xs font-bold text-stone-600">No Technical Clubs Listed Yet</p>
            </div>
          )}
        </div>

        {/* Non-Technical / Cultural Clubs Section */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-700" />
              <span>Cultural & Creative Clubs ({nonTechClubs.length})</span>
            </h2>
          </div>

          {nonTechClubs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {nonTechClubs.map((club) => (
                <ClubCard key={club.id} club={club} />
              ))}
            </div>
          ) : (
            <div className="py-8 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-1">
              <p className="text-xs font-bold text-stone-600">No Non-Technical Clubs Listed Yet</p>
            </div>
          )}
        </div>
      </main>
    </AppLayout>
  );
}
