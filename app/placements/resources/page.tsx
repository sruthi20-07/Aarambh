import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getResources } from "@/app/actions/placement_resources";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { ResourcesClientContainer } from "@/components/resources/ResourcesClientContainer";
import { BookOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Placement Preparation Resources Repository | Aarambh - SVECW",
  description: "SVECW placement repository: aptitude notes, DSA sheets, company-specific OA papers, and interview preparation guides.",
};

export default async function PlacementResourcesPage() {
  const data = await getResources();

  if (!data.user) {
    redirect("/login");
  }

  return (
    <AppLayout profile={data.profile}>
      <PlacementSubNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner */}
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 space-y-3">
          <div className="relative z-10 space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
              <BookOpen className="w-3.5 h-3.5" />
              SVECW Placement Library
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Placement Resources Repository
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Everything you need for placement preparation in one place. Explore company-specific OA archives, DSA sheets, and aptitude guides uploaded by seniors and alumni.
            </p>
          </div>
        </div>

        {/* Client Container */}
        <ResourcesClientContainer
          initialResources={data.resources}
          initialFeatured={data.featuredResources}
        />
      </main>
    </AppLayout>
  );
}
