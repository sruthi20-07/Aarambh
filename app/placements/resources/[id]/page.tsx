import { Metadata } from "next";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { getResourceDetail, incrementDownloads } from "@/app/actions/placement_resources";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import {
  ArrowLeft,
  BookOpen,
  Download,
  ExternalLink,
  User,
  Calendar,
  Building2,
  FileText,
  Video,
  Globe,
  Folder,
  Award,
  ChevronRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

interface ResourceDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ResourceDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await getResourceDetail(id);
  return {
    title: data.resource ? `${data.resource.title} | SVECW Placement Resources` : "Resource Details | Aarambh",
    description: data.resource ? data.resource.description || "Placement study guide" : "Placement study material details",
  };
}

export default async function ResourceDetailPage({ params }: ResourceDetailPageProps) {
  const { id } = await params;
  const data = await getResourceDetail(id);

  if (!data.resource) {
    notFound();
  }

  const res = data.resource;
  const formattedDate = new Date(res.created_at).toLocaleDateString("en-US", {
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
          href="/placements/resources"
          className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-[#991b1b] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Placement Resources Repository</span>
        </Link>

        {/* Detail Hero Card */}
        <div className="relative rounded-3xl bg-white border border-stone-200/80 shadow-xl p-6 sm:p-8 space-y-6">
          {/* Header Row */}
          <div className="space-y-3 pb-4 border-b border-stone-100">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase font-mono px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                {res.category}
              </span>
              <span className="text-[10px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-700 border border-stone-200">
                {res.company_name}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 border border-stone-200">
                Difficulty: {res.difficulty}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-serif leading-tight">
              {res.title}
            </h1>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Resource Description & Scope
            </h3>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium bg-[#faf6ef] p-4 rounded-2xl border border-stone-200">
              {res.description ||
                "No detailed description provided. Click below to download or view this placement preparation material."}
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-medium text-stone-600">
            <div className="p-3 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <User className="w-3 h-3 text-stone-500" /> Uploaded By
              </span>
              <p className="font-bold text-stone-900 truncate">{res.uploaded_by_name}</p>
            </div>

            <div className="p-3 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Calendar className="w-3 h-3 text-stone-500" /> Upload Date
              </span>
              <p className="font-bold text-stone-900">{formattedDate}</p>
            </div>

            <div className="p-3 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Download className="w-3 h-3 text-stone-500" /> Total Downloads
              </span>
              <p className="font-bold text-stone-900 font-mono">{res.downloads}</p>
            </div>

            <div className="p-3 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
              <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Building2 className="w-3 h-3 text-stone-500" /> Company
              </span>
              <p className="font-bold text-[#991b1b] truncate">{res.company_name}</p>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-4">
            <span className="text-xs text-stone-500 font-medium">
              Verified campus preparation material
            </span>

            <a
              href={res.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-2xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold text-xs transition flex items-center gap-2 shadow-lg shadow-rose-950/20"
            >
              {res.resource_type === "YouTube" || res.resource_type === "Link" ? (
                <>
                  <ExternalLink className="w-4 h-4" />
                  <span>Open External Link</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Resource Document</span>
                </>
              )}
            </a>
          </div>
        </div>

        {/* Related Resources Feed */}
        {data.relatedResources && data.relatedResources.length > 0 && (
          <div className="space-y-4 pt-4">
            <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-700" />
              <span>Related Placement Materials</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {data.relatedResources.map((rel) => (
                <div
                  key={rel.id}
                  className="p-4 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                      {rel.category}
                    </span>
                    <h3 className="text-xs font-extrabold text-stone-900 font-serif line-clamp-2">
                      {rel.title}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="text-stone-500 text-[11px] font-medium">{rel.company_name}</span>
                    <Link
                      href={`/placements/resources/${rel.id}`}
                      className="text-[#991b1b] font-bold hover:underline flex items-center gap-0.5"
                    >
                      <span>View</span>
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </AppLayout>
  );
}
