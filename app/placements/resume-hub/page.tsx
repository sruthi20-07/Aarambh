import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getResumes } from "@/app/actions/resumes";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { ResumeHubClientContainer } from "@/components/resumes/ResumeHubClientContainer";
import { FolderGit2 } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My ATS Resume Hub | Aarambh - SVECW",
  description: "SVECW student permanent resume management space: upload, preview, replace, and download PDF resumes.",
};

export default async function ResumeHubPage() {
  const data = await getResumes();

  if (!data.user) {
    redirect("/login");
  }

  return (
    <AppLayout profile={data.profile}>
      <PlacementSubNav />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner */}
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 space-y-3">
          <div className="relative z-10 space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
              <FolderGit2 className="w-3.5 h-3.5" />
              Permanent Resume Vault
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              My ATS Resume Hub
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              This primary resume will be automatically used across all campus placement drives, recruiter applications, and alumni referral requests.
            </p>
          </div>
        </div>

        {/* Client Container */}
        <ResumeHubClientContainer
          initialResumes={data.resumes}
          initialCurrentResume={data.currentResume}
        />
      </main>
    </AppLayout>
  );
}
