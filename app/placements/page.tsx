import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getPlacementDashboardData } from "@/app/actions/placements";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { CompanyCard } from "@/components/placements/CompanyCard";
import { PlacementCard } from "@/components/placements/PlacementCard";
import {
  Briefcase,
  Building2,
  FileText,
  BookOpen,
  Users,
  FolderGit2,
  ArrowRight,
  Download,
  CheckCircle2,
  Upload,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Student Placement Portal | Aarambh - SVECW",
  description: "SVECW student placement portal: active drives, interview experiences, ATS resumes, and alumni referrals.",
};

export default async function PlacementsDashboardPage() {
  const data = await getPlacementDashboardData();

  if (!data.user) {
    redirect("/login");
  }

  const profile = data.profile;
  const firstName = profile?.full_name?.split(" ")[0] || "Vishnuite";
  const branchCode = profile?.branches?.code || profile?.branches?.name || "Dept";

  return (
    <AppLayout profile={profile}>
      <PlacementSubNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Top Section: Welcome & Student Resume Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Welcome Banner */}
          <div className="lg:col-span-2 relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 flex flex-col justify-between space-y-4">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

            <div className="relative z-10 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
                <Sparkles className="w-3.5 h-3.5" />
                SVECW Campus Recruitment & Placement Portal
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
                Namaste, {firstName}! 🎓
              </h1>

              <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium max-w-xl">
                Explore active campus recruiter drives, read verified technical interview round breakdowns, and connect with alumni for job referrals.
              </p>
            </div>

            {/* Sub-Badges */}
            <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-2 text-xs font-semibold">
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                🎓 Year {profile?.year || 1}
              </span>
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                📚 {branchCode}
              </span>
              <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20 font-mono text-amber-200">
                Average Package: {data.avgCtcLpa} LPA
              </span>
            </div>
          </div>

          {/* Student Resume Status Card */}
          <div className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                  <FolderGit2 className="w-5 h-5 text-[#991b1b]" />
                </div>
                <span className="text-[10px] font-extrabold font-mono uppercase px-2.5 py-0.5 rounded-full bg-rose-50 text-[#991b1b] border border-rose-200">
                  ATS Resume Status
                </span>
              </div>

              <div>
                <h3 className="text-base font-extrabold text-stone-900 font-serif">
                  Your Primary Resume
                </h3>
                <p className="text-xs text-stone-500 font-medium pt-1">
                  {data.userResume
                    ? `Active Resume: ${data.userResume.title}`
                    : "No primary placement resume uploaded yet."}
                </p>
              </div>

              {data.userResume ? (
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Resume Ready for Campus Drives</span>
                </div>
              ) : (
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-2">
                  <Upload className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Upload resume to apply for company drives</span>
                </div>
              )}
            </div>

            <Link
              href="/placements/resume-hub"
              className="w-full py-2.5 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
            >
              <span>{data.userResume ? "View & Update Resume" : "Upload ATS Resume"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Real Statistics Bar (4 Metric Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-stone-200/80 shadow-md space-y-1">
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                Recruiter Drives
              </span>
              <Building2 className="w-4 h-4 text-[#991b1b]" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-serif">
              {data.companiesCount}
            </p>
            <p className="text-[11px] text-stone-500 font-medium">Active Campus Recruiters</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-stone-200/80 shadow-md space-y-1">
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                Experiences
              </span>
              <FileText className="w-4 h-4 text-amber-700" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-serif">
              {data.experiencesCount}
            </p>
            <p className="text-[11px] text-stone-500 font-medium">Verified Interview Stories</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-stone-200/80 shadow-md space-y-1">
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                Resources
              </span>
              <BookOpen className="w-4 h-4 text-emerald-700" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-serif">
              {data.resourcesCount}
            </p>
            <p className="text-[11px] text-stone-500 font-medium">Study Guides & OA Papers</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-stone-200/80 shadow-md space-y-1">
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                Referrals
              </span>
              <Users className="w-4 h-4 text-sky-700" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-serif">
              {data.referralsCount}
            </p>
            <p className="text-[11px] text-stone-500 font-medium">Alumni Job Requests</p>
          </div>
        </div>

        {/* 1. Upcoming Campus Recruiters */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#991b1b]" />
              <span>Upcoming & Active Drives ({data.topCompanies.length})</span>
            </h2>
            <Link
              href="/placements/companies"
              className="text-xs font-bold text-[#991b1b] hover:underline flex items-center gap-1"
            >
              <span>Explore All Recruiters</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data.topCompanies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.topCompanies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          ) : (
            <div className="py-8 text-center bg-white rounded-3xl border border-dashed border-stone-300">
              <p className="text-xs font-bold text-stone-600">No active company drives listed yet.</p>
            </div>
          )}
        </div>

        {/* 2. Recently Added Interview Experiences */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-700" />
              <span>Recently Added Interview Experiences</span>
            </h2>
            <Link
              href="/placements/experiences"
              className="text-xs font-bold text-[#991b1b] hover:underline flex items-center gap-1"
            >
              <span>View All Experiences</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data.recentExperiences.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.recentExperiences.map((exp) => (
                <PlacementCard key={exp.id} experience={exp} />
              ))}
            </div>
          ) : (
            <div className="py-8 text-center bg-white rounded-3xl border border-dashed border-stone-300">
              <p className="text-xs font-bold text-stone-600">No interview experiences posted yet.</p>
            </div>
          )}
        </div>

        {/* 3. Latest Placement Resources */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-700" />
              <span>Latest Placement Resources & OA Papers</span>
            </h2>
            <Link
              href="/placements/resources"
              className="text-xs font-bold text-[#991b1b] hover:underline flex items-center gap-1"
            >
              <span>Browse All Resources</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data.latestResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {data.latestResources.map((res) => (
                <div
                  key={res.id}
                  className="p-5 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                      {res.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-stone-900 font-serif leading-snug">
                      {res.title}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-[11px] text-stone-500 font-medium truncate">
                      {res.company_name}
                    </span>
                    <a
                      href={res.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-bold transition flex items-center gap-1 shadow-xs"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center bg-white rounded-3xl border border-dashed border-stone-300">
              <p className="text-xs font-bold text-stone-600">No placement resources added yet.</p>
            </div>
          )}
        </div>

        {/* 4. Recent Alumni Referrals Board Preview */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
              <Users className="w-5 h-5 text-sky-700" />
              <span>Recent Alumni Referrals Board</span>
            </h2>
            <Link
              href="/placements/referrals"
              className="text-xs font-bold text-[#991b1b] hover:underline flex items-center gap-1"
            >
              <span>View Referral Board</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data.recentReferrals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {data.recentReferrals.map((ref) => (
                <div
                  key={ref.id}
                  className="p-5 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-stone-800">
                        {ref.target_company}
                      </span>
                      <span className="text-[10px] font-extrabold uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                        {ref.status}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-stone-900 font-serif leading-snug">
                      {ref.role_title}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="text-stone-500 font-medium">Candidate: {ref.student_name}</span>
                    <a
                      href={ref.resume_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#991b1b] font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Resume</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center bg-white rounded-3xl border border-dashed border-stone-300">
              <p className="text-xs font-bold text-stone-600">No referral requests posted yet.</p>
            </div>
          )}
        </div>
      </main>
    </AppLayout>
  );
}
