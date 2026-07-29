import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getMyApplications } from "@/app/actions/referrals";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { MyApplicationsClientContainer } from "@/components/referrals/MyApplicationsClientContainer";
import { Send, ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Submitted Referral Applications | Aarambh - SVECW",
  description: "Track status of your job referral applications submitted to seniors and alumni.",
};

export default async function MyReferralApplicationsPage() {
  const data = await getMyApplications();

  return (
    <AppLayout profile={null}>
      <PlacementSubNav />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Back Link */}
        <Link
          href="/referrals"
          className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-[#991b1b] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Referral Board</span>
        </Link>

        {/* Banner */}
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 space-y-3">
          <div className="relative z-10 space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
              <Send className="w-3.5 h-3.5" />
              Referral Tracker
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              My Referral Applications
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Track real-time status of your referral requests submitted to seniors and alumni.
            </p>
          </div>
        </div>

        {/* Client Container */}
        <MyApplicationsClientContainer initialApplications={data.applications} />
      </main>
    </AppLayout>
  );
}
