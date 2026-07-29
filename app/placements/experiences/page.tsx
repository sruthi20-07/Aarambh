import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getPlacementExperiences } from "@/app/actions/placements";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { PlacementsClientContainer } from "@/components/placements/PlacementsClientContainer";
import { FileText } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Interview Experiences Board | Aarambh - SVECW",
  description: "Read verified SVECW campus interview experiences, OA question archives, and technical round breakdowns.",
};

export default async function PlacementExperiencesPage() {
  const data = await getPlacementExperiences();

  if (!data.user) {
    redirect("/login");
  }

  return (
    <AppLayout profile={data.profile}>
      <PlacementSubNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 space-y-3">
          <div className="relative z-10 space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
              <FileText className="w-3.5 h-3.5" />
              Verified SVECW Interview Archives
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Campus Interview Experiences
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Read step-by-step interview round breakdowns, Online Assessment coding questions, and advice shared by senior Vishnuites.
            </p>
          </div>
        </div>

        <PlacementsClientContainer initialExperiences={data.experiences} />
      </main>
    </AppLayout>
  );
}
