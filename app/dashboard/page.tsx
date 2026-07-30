import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getDashboardData } from "@/app/actions/dashboard";

import { AppLayout } from "@/components/layout/AppLayout";
import { HeroCard } from "@/components/dashboard/HeroCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard | Aarambh",
};

export default async function DashboardPage() {
  const data = await getDashboardData();

  if (!data.user) {
    redirect("/login");
  }

  return (
    <AppLayout
      profile={data.profile}
      unreadCount={data.unreadNotificationsCount}
    >
      <main className="max-w-7xl mx-auto px-6 py-8">

        <HeroCard profile={data.profile} />

      </main>
    </AppLayout>
  );
}