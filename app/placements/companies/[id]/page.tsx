import { Metadata } from "next";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { getCompanyDetail } from "@/app/actions/placements";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { PlacementCard } from "@/components/placements/PlacementCard";
import {
  ArrowLeft,
  Building2,
  ExternalLink,
  Calendar,
  Award,
  CheckCircle2,
  BookOpen,
  FileText,
  Globe,
  Briefcase,
  Layers,
  Download,
} from "lucide-react";

export const dynamic = "force-dynamic";

interface CompanyDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: CompanyDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await getCompanyDetail(id);
  return {
    title: data.company ? `${data.company.name} | SVECW Placements` : "Company Details | Aarambh",
    description: data.company ? `${data.company.name} campus recruitment drive details, hiring process, and interview experiences.` : "Company details",
  };
}

export default async function CompanyDetailPage({ params }: CompanyDetailPageProps) {
  const { id } = await params;
  const data = await getCompanyDetail(id);

  if (!data.company) {
    notFound();
  }

  const company = data.company;
  const formattedDeadline = company.application_deadline
    ? new Date(company.application_deadline).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Ongoing";

  return (
    <AppLayout profile={null}>
      <PlacementSubNav />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Back Link */}
        <Link
          href="/placements/companies"
          className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-[#991b1b] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Recruiter Directory</span>
        </Link>

        {/* Company Detail Hero Card */}
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 space-y-6">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

          <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white text-[#991b1b] font-bold text-2xl flex items-center justify-center border border-white/30 shrink-0 shadow-lg overflow-hidden">
                {company.logo_url ? (
                  <img src={company.logo_url} alt={company.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{company.name.slice(0, 2).toUpperCase()}</span>
                )}
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-300 uppercase font-mono tracking-wider">
                  {company.industry || "Technology Recruiter"}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight">
                  {company.name}
                </h1>
                <p className="text-xs text-amber-100/90 font-medium">Target Role: {company.role_title}</p>
              </div>
            </div>

            <div className="bg-white/15 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 text-center shadow-md">
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-serif block">
                {company.ctc_lpa} LPA
              </span>
              <span className="text-[10px] font-bold uppercase text-amber-100/80 tracking-wider">
                CTC Package
              </span>
            </div>
          </div>

          {/* Quick Meta Footer */}
          <div className="relative z-10 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                📅 Deadline: <strong>{formattedDeadline}</strong>
              </span>
              {company.website_url && (
                <a
                  href={company.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20 hover:bg-white/25 transition flex items-center gap-1.5 text-amber-200"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Official Careers Site</span>
                </a>
              )}
            </div>

            {company.apply_url && (
              <a
                href={company.apply_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#991b1b] font-bold text-xs shadow-md hover:bg-rose-50 transition"
              >
                <span>Apply on Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Section 1: Overview & Eligibility */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Company Overview */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md space-y-3">
            <h2 className="text-lg font-extrabold text-stone-900 font-serif flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#991b1b]" />
              <span>Company Overview</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
              {company.description ||
                `${company.name} is a leading ${company.industry || "technology"} recruiter visiting Shri Vishnu Engineering College For Women for campus recruitment drives.`}
            </p>
          </div>

          {/* Placement Eligibility Rules */}
          <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md space-y-3">
            <h2 className="text-lg font-extrabold text-stone-900 font-serif flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              <span>Eligibility Requirements</span>
            </h2>

            <div className="space-y-2 text-xs font-medium text-stone-700">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf6ef] border border-stone-200">
                <span>Minimum Cutoff CGPA:</span>
                <strong className="text-stone-900 font-mono text-sm">{company.min_cgpa}</strong>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf6ef] border border-stone-200">
                <span>Eligible Departments:</span>
                <strong className="text-[#991b1b]">{company.eligible_branches.join(", ")}</strong>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#faf6ef] border border-stone-200">
                <span>Eligible Graduating Year:</span>
                <strong className="text-stone-900 font-mono">Year {company.eligible_years.join(", ")}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Typical Hiring Process & Interview Rounds Breakdown */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-md space-y-4">
          <h2 className="text-lg font-extrabold text-stone-900 font-serif flex items-center gap-2">
            <Layers className="w-5 h-5 text-purple-700" />
            <span>Typical Hiring Process & Interview Rounds</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-2">
              <span className="text-[10px] font-extrabold uppercase font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                Round 1
              </span>
              <h3 className="text-sm font-bold text-stone-900">Online Assessment (OA)</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Coding questions, Quantitative Aptitude, Verbal Reasoning, and Technical CS MCQs.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-2">
              <span className="text-[10px] font-extrabold uppercase font-mono px-2 py-0.5 rounded bg-purple-100 text-purple-900 border border-purple-300">
                Round 2
              </span>
              <h3 className="text-sm font-bold text-stone-900">Technical Interview</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Live Data Structures coding, DBMS SQL queries, System Design, and Project resume grill.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-2">
              <span className="text-[10px] font-extrabold uppercase font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
                Round 3
              </span>
              <h3 className="text-sm font-bold text-stone-900">Managerial & HR Round</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Behavioral questions, teamwork scenarios, relocation preference, and offer discussion.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Company Placement Resources */}
        {data.resources && data.resources.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-700" />
              <span>{company.name} Placement Resources & OA Papers ({data.resources.length})</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.resources.map((res) => (
                <div
                  key={res.id}
                  className="p-5 rounded-3xl bg-white border border-stone-200/80 shadow-md space-y-3 flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                      {res.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-stone-900 font-serif">
                      {res.title}
                    </h3>
                  </div>

                  <a
                    href={res.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-bold transition flex items-center gap-1 shrink-0 shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 4: Verified Student Interview Experiences */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-700" />
            <span>{company.name} Verified Interview Stories ({data.experiences.length})</span>
          </h2>

          {data.experiences.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.experiences.map((exp) => (
                <PlacementCard key={exp.id} experience={exp} />
              ))}
            </div>
          ) : (
            <div className="py-10 text-center bg-white rounded-3xl border border-dashed border-stone-300">
              <p className="text-xs font-bold text-stone-600">No student interview experiences posted for {company.name} yet.</p>
            </div>
          )}
        </div>
      </main>
    </AppLayout>
  );
}
