import { Metadata } from "next";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { getReferralDetail } from "@/app/actions/referrals";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { ApplyReferralModal } from "@/components/referrals/ApplyReferralModal";
import {
  ArrowLeft,
  Building2,
  MapPin,
  DollarSign,
  Calendar,
  Users,
  CheckCircle2,
  ExternalLink,
  User,
  Briefcase,
} from "lucide-react";

export const dynamic = "force-dynamic";

interface ReferralDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ReferralDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await getReferralDetail(id);
  return {
    title: data.referral ? `${data.referral.role} at ${data.referral.company_name} | SVECW Referrals` : "Referral Details | Aarambh",
    description: data.referral ? `Job referral opportunity for ${data.referral.role} at ${data.referral.company_name}.` : "Referral details",
  };
}

export default async function ReferralDetailPage({ params }: ReferralDetailPageProps) {
  const { id } = await params;
  const data = await getReferralDetail(id);

  if (!data.referral) {
    notFound();
  }

  const referral = data.referral;
  const formattedDeadline = referral.deadline
    ? new Date(referral.deadline).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Ongoing";
  const formattedCreated = new Date(referral.created_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <AppLayout profile={null}>
      <PlacementSubNav />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Back Link */}
        <Link
          href="/referrals"
          className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-[#991b1b] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Referral Board</span>
        </Link>

        {/* Hero Card */}
        <div className="relative rounded-3xl bg-white border border-stone-200/80 shadow-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#faf6ef] border border-stone-200 text-[#991b1b] font-bold text-2xl font-serif flex items-center justify-center shrink-0 shadow-md">
                {referral.company_name.slice(0, 2).toUpperCase()}
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                    {referral.status}
                  </span>
                  <span className="text-xs font-bold text-stone-500 font-mono">
                    {referral.job_type}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-serif leading-tight">
                  {referral.role}
                </h1>
                <p className="text-sm font-bold text-[#991b1b]">{referral.company_name}</p>
              </div>
            </div>

            <div className="bg-[#faf6ef] px-5 py-3 rounded-2xl border border-stone-200 text-center">
              <span className="text-xl sm:text-2xl font-extrabold text-emerald-800 font-mono block">
                {referral.package}
              </span>
              <span className="text-[10px] font-bold uppercase text-stone-500 tracking-wider">
                CTC Package
              </span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-medium text-stone-600">
            <div className="p-3.5 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <MapPin className="w-3 h-3 text-stone-500" /> Location
              </span>
              <p className="font-bold text-stone-900 truncate">{referral.location}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Calendar className="w-3 h-3 text-stone-500" /> Deadline
              </span>
              <p className="font-bold text-stone-900">{formattedDeadline}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Users className="w-3 h-3 text-stone-500" /> Vacancies
              </span>
              <p className="font-bold text-stone-900 font-mono">{referral.vacancies} openings</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <User className="w-3 h-3 text-stone-500" /> Referrer
              </span>
              <p className="font-bold text-stone-900 truncate">{referral.posted_by_name}</p>
            </div>
          </div>

          {/* Description & Eligibility */}
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Job Requirements & Scope
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium bg-[#faf6ef] p-4 rounded-2xl border border-stone-200 whitespace-pre-wrap">
                {referral.description || "No specific description provided by referrer."}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Eligibility Criteria
              </h3>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                {referral.eligibility}
              </div>
            </div>
          </div>

          {/* Application Footer */}
          <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-stone-500 font-medium">
              <span>Posted on {formattedCreated}</span>
              {referral.application_link && (
                <>
                  <span>•</span>
                  <a
                    href={referral.application_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#991b1b] font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Careers Portal Link</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </>
              )}
            </div>

            {referral.user_has_applied ? (
              <span className="px-5 py-2.5 rounded-2xl bg-emerald-100 text-emerald-900 font-bold text-xs border border-emerald-300 flex items-center gap-1.5 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Application Submitted to Referrer</span>
              </span>
            ) : (
              <a
                href={`/referrals`}
                className="px-5 py-2.5 rounded-2xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold text-xs transition shadow-md"
              >
                Apply via Referral Board
              </a>
            )}
          </div>
        </div>
      </main>
    </AppLayout>
  );
}
