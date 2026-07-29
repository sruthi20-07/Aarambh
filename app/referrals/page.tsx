import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getReferrals } from "@/app/actions/referrals";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { ReferralsClientContainer } from "@/components/referrals/ReferralsClientContainer";
import { Users } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Alumni & Senior Referral Board | Aarambh - SVECW",
  description: "Connect with SVECW seniors and alumni for internship and placement job referrals.",
};

export default async function ReferralsBoardPage() {
  const data = await getReferrals();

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
              <Users className="w-3.5 h-3.5" />
              SVECW Alumni Network
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Referral Board
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Connect with seniors and alumni for internship and placement referrals at top tech companies.
            </p>
          </div>
        </div>

        {/* Client Container */}
        <ReferralsClientContainer
          initialReferrals={data.referrals}
          userResumes={data.userResumes}
        />
      </main>
    </AppLayout>
  );
}
