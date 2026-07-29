import { Metadata } from "next";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { getClubDetail } from "@/app/actions/clubs";
import { AppLayout } from "@/components/layout/AppLayout";
import { ClubMemberList } from "@/components/clubs/ClubMemberList";
import { ClubAdminEditModal } from "@/components/clubs/ClubAdminEditModal";
import { ArrowLeft, Mail, Code, Award, UserPlus } from "lucide-react";

export const dynamic = "force-dynamic";

interface ClubDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ClubDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await getClubDetail(id);
  return {
    title: data.club ? `${data.club.name} | SVECW Clubs` : "Club Details | Aarambh",
    description: data.club?.description || "Student club at Shri Vishnu Engineering College For Women.",
  };
}

export default async function ClubDetailPage({ params }: ClubDetailPageProps) {
  const { id } = await params;
  const data = await getClubDetail(id);

  if (!data.user) {
    redirect("/login");
  }

  if (!data.club) {
    notFound();
  }

  const club = data.club;
  const profile = data.profile;
  const isTechnical = club.category === "technical";

  return (
    <AppLayout profile={profile}>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Back Link */}
        <Link
          href="/clubs"
          className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-[#991b1b] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Campus Clubs Directory</span>
        </Link>

        {/* Club Hero Card */}
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 space-y-6">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

          <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white text-[#991b1b] font-bold text-2xl flex items-center justify-center border border-white/30 shrink-0 shadow-lg overflow-hidden">
                {club.logo_url ? (
                  <img src={club.logo_url} alt={club.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{club.name.slice(0, 2).toUpperCase()}</span>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/15 backdrop-blur-md border border-white/20 text-amber-200">
                    {isTechnical ? <Code className="w-3.5 h-3.5" /> : <Award className="w-3.5 h-3.5" />}
                    <span>{isTechnical ? "Technical Society" : "Cultural / Non-Tech"}</span>
                  </span>

                  {club.is_recruiting && (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-500 text-white font-mono shadow-md animate-pulse">
                      <UserPlus className="w-3.5 h-3.5" /> Recruiting Members
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight">
                  {club.name}
                </h1>
              </div>
            </div>

            {/* Admin Controls Modal Button */}
            {data.isAdmin && (
              <ClubAdminEditModal club={club} onSuccess={async () => {}} />
            )}
          </div>

          {/* Contact Details */}
          {club.contact_email && (
            <div className="relative z-10 pt-2 flex items-center gap-2 text-xs font-medium text-amber-100/90">
              <Mail className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Contact Lead: {club.contact_email}</span>
            </div>
          )}
        </div>

        {/* Club Description & Mission */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-md space-y-3">
          <h2 className="text-lg font-extrabold text-stone-900 font-serif">
            About {club.name}
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed font-medium whitespace-pre-wrap">
            {club.description || "No description provided for this club yet."}
          </p>
        </div>

        {/* Club Member Roster */}
        <ClubMemberList members={data.members} />
      </main>
    </AppLayout>
  );
}
