import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getDoubtsData } from "@/app/actions/doubts";
import { AppLayout } from "@/components/layout/AppLayout";
import { DoubtsClientContainer } from "@/components/doubts/DoubtsClientContainer";
import { MessageSquare } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Peer Doubt Board | Aarambh - SVECW",
  description: "Ask anonymous technical doubts, seek career mentorship, and solve subject questions at SVECW.",
};

export default async function DoubtsPage() {
  const data = await getDoubtsData();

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
              <MessageSquare className="w-3.5 h-3.5" />
              SVECW Peer & Senior Mentorship Community
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Campus Peer Doubt Board
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Clear academic queries, post questions anonymously without hesitation, and collaborate with senior Vishnuites on core subjects and programming.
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

        {/* Doubts List & Filters */}
        <DoubtsClientContainer subjects={data.subjects} initialDoubts={data.doubts} />
      </main>
    </AppLayout>
  );
}
