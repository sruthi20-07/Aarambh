import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getGamificationData } from "@/app/actions/gamification";
import { AppLayout } from "@/components/layout/AppLayout";
import { UserPointsCard } from "@/components/gamification/UserPointsCard";
import { LeaderboardTable } from "@/components/gamification/LeaderboardTable";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Campus XP & Leaderboards | Aarambh - SVECW",
  description: "Track student points, karma rewards, and SVECW department leaderboard rankings.",
};

export default async function GamificationPage() {
  const data = await getGamificationData();

  if (!data.user) {
    redirect("/login");
  }

  const profile = data.profile;
  const userName = profile?.full_name || "Vishnuite Student";

  return (
    <AppLayout profile={profile}>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Personal Points Header Card */}
        <UserPointsCard
          points={data.userPoints}
          rank={data.userRank}
          userName={userName}
        />

        {/* Top 10 Leaderboard Table */}
        <LeaderboardTable
          leaderboard={data.topLeaderboard}
          currentUserId={data.user?.id}
        />
      </main>
    </AppLayout>
  );
}
