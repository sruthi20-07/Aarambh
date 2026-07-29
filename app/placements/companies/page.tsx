import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getPlacementCompanies } from "@/app/actions/placements";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { CompaniesClientContainer } from "@/components/placements/CompaniesClientContainer";
import { Building2 } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Visiting Recruiter Companies | Aarambh - SVECW",
  description: "Browse companies visiting SVECW for campus placements, eligibility CGPA, CTC packages, and interview archives.",
};

export default async function PlacementCompaniesPage() {
  const data = await getPlacementCompanies();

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
              <Building2 className="w-3.5 h-3.5" />
              SVECW Recruiter Directory
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Visiting Tech & Corporate Recruiters
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Explore active companies conducting campus recruitment drives, check department eligibility cutoffs, CTC packages, and view company interview stories.
            </p>
          </div>
        </div>

        {/* Interactive Search, Filter & Companies Container */}
        <CompaniesClientContainer initialCompanies={data.companies} />
      </main>
    </AppLayout>
  );
}
