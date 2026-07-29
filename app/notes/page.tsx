import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getNotesData } from "@/app/actions/notes";
import { AppLayout } from "@/components/layout/AppLayout";
import { NotesClientContainer } from "@/components/notes/NotesClientContainer";
import { BookOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Academic Notes & Resources | Aarambh - SVECW",
  description: "Browse subject lecture notes, recorded videos, PYQs, and upload study materials.",
};

export default async function NotesPage() {
  const data = await getNotesData();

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
              <BookOpen className="w-3.5 h-3.5" />
              SVECW Digital Study Library
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Notes & Academic Resources
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Access subject-wise syllabus notes, previous year question papers (PYQs), recorded lectures, and curated web links for your department.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-semibold">
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                🎓 Year {profile?.year || 1}
              </span>
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                📚 {branchName}
              </span>
            </div>
          </div>
        </div>

        {/* Notes Interactive Container */}
        <NotesClientContainer subjects={data.subjects} initialResources={data.resources} />
      </main>
    </AppLayout>
  );
}
