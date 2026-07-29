"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReferralApplicationRecord, withdrawApplication } from "@/app/actions/referrals";
import { Building2, Calendar, FileText, CheckCircle2, XCircle, Clock, ExternalLink, Loader2, ArrowRight } from "lucide-react";

interface MyApplicationsClientContainerProps {
  initialApplications: ReferralApplicationRecord[];
}

export function MyApplicationsClientContainer({
  initialApplications,
}: MyApplicationsClientContainerProps) {
  const router = useRouter();
  const [withdrawingId, setWithdrawingId] = useState<string | null>(null);

  const handleWithdraw = async (appId: string) => {
    setWithdrawingId(appId);
    await withdrawApplication(appId);
    setWithdrawingId(null);
    router.refresh();
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "accepted":
        return "bg-emerald-100 text-emerald-900 border-emerald-300";
      case "rejected":
        return "bg-rose-100 text-rose-900 border-rose-300";
      case "viewed":
        return "bg-purple-100 text-purple-900 border-purple-300";
      case "withdrawn":
        return "bg-stone-200 text-stone-600 border-stone-300";
      default:
        return "bg-sky-100 text-sky-900 border-sky-300";
    }
  };

  if (initialApplications.length === 0) {
    return (
      <div className="p-8 sm:p-12 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-4 shadow-sm">
        <Building2 className="w-10 h-10 text-stone-400 mx-auto" />
        <div className="space-y-1 max-w-sm mx-auto">
          <h3 className="text-lg font-extrabold text-stone-900 font-serif">
            No Referral Applications Submitted Yet
          </h3>
          <p className="text-xs text-stone-500 leading-relaxed font-medium">
            Browse active referral openings posted by alumni and submit your ATS resume for job referrals.
          </p>
        </div>

        <Link
          href="/referrals"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#991b1b] text-white text-xs font-bold shadow-md hover:bg-[#7f1d1d] transition"
        >
          <span>Browse Referral Board</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-base font-bold text-stone-900 font-serif">
        Submitted Applications ({initialApplications.length})
      </h3>

      <div className="space-y-4">
        {initialApplications.map((app) => {
          const ref = app.referral;
          const formattedDate = new Date(app.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });

          return (
            <div
              key={app.id}
              className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-stone-100">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                      {ref?.company_name || "Company"}
                    </span>
                    <h4 className="text-base font-extrabold text-stone-900 font-serif">
                      {ref?.role || "Referral Role"}
                    </h4>
                  </div>

                  <span
                    className={`text-[10px] font-extrabold uppercase font-mono px-3 py-1 rounded-full border ${getStatusBadge(
                      app.status
                    )}`}
                  >
                    {app.status}
                  </span>
                </div>

                {/* Pitch Message Snippet */}
                {app.message && (
                  <div className="p-3.5 rounded-2xl bg-[#faf6ef] border border-stone-200 text-xs text-stone-700 leading-relaxed font-medium">
                    <span className="font-bold text-stone-900 block text-[11px] uppercase tracking-wider text-stone-500 pb-0.5">
                      Your Pitch Note:
                    </span>
                    {app.message}
                  </div>
                )}
              </div>

              {/* Footer Row */}
              <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3 text-stone-500 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-stone-400" />
                    Applied: {formattedDate}
                  </span>

                  {app.resume_url && (
                    <a
                      href={app.resume_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#991b1b] font-bold hover:underline flex items-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Attached Resume</span>
                    </a>
                  )}
                </div>

                {app.status !== "Withdrawn" && (
                  <button
                    type="button"
                    onClick={() => handleWithdraw(app.id)}
                    disabled={withdrawingId === app.id}
                    className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs transition disabled:opacity-50"
                  >
                    {withdrawingId === app.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <span>Withdraw Application</span>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
