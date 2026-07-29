"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ReferralRecord } from "@/app/actions/referrals";
import { ApplyReferralModal } from "@/components/referrals/ApplyReferralModal";
import { Building2, MapPin, DollarSign, Calendar, Users, ChevronRight, CheckCircle2, User, ExternalLink, Bookmark } from "lucide-react";

interface ReferralCardProps {
  referral: ReferralRecord;
  userResumes: any[];
  onRefresh: () => void;
}

export function ReferralCard({ referral, userResumes, onRefresh }: ReferralCardProps) {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const formattedDeadline = referral.deadline
    ? new Date(referral.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "Ongoing";

  return (
    <>
      <div className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-4 flex flex-col justify-between group">
        <div className="space-y-3">
          {/* Header Row: Company logo & Status Badge */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-[#faf6ef] border border-stone-200 text-[#991b1b] font-bold text-xl font-serif flex items-center justify-center shrink-0 overflow-hidden shadow-2xs group-hover:scale-105 transition-transform">
                {referral.company_name.slice(0, 2).toUpperCase()}
              </div>

              <div className="min-w-0">
                <h4 className="text-base font-extrabold text-stone-900 font-serif leading-snug truncate group-hover:text-[#991b1b] transition">
                  {referral.company_name}
                </h4>
                <p className="text-xs text-stone-500 font-medium truncate">
                  Role: {referral.role}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setBookmarked(!bookmarked)}
                className={`p-1.5 rounded-xl border transition ${
                  bookmarked
                    ? "bg-amber-100 text-amber-800 border-amber-300"
                    : "bg-stone-50 text-stone-400 border-stone-200 hover:text-stone-700"
                }`}
                title="Bookmark opportunity"
              >
                <Bookmark className="w-3.5 h-3.5" />
              </button>

              <span
                className={`text-[10px] font-extrabold font-mono uppercase px-2.5 py-0.5 rounded-full border ${
                  referral.status === "Open"
                    ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                    : "bg-stone-200 text-stone-600 border-stone-300"
                }`}
              >
                {referral.status}
              </span>
            </div>
          </div>

          {/* Details Pill Box */}
          <div className="p-3.5 rounded-2xl bg-[#faf6ef] border border-stone-200/80 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
              <span className="text-emerald-800 font-mono">
                💰 {referral.package}
              </span>
              <span className="text-stone-600 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-stone-400" />
                {referral.location}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-500 font-medium pt-1">
              <span className="bg-white px-2 py-0.5 rounded border border-stone-200">
                Deadline: <strong>{formattedDeadline}</strong>
              </span>
              <span className="bg-white px-2 py-0.5 rounded border border-stone-200 font-mono">
                Vacancies: <strong>{referral.vacancies}</strong>
              </span>
              <span className="bg-white px-2 py-0.5 rounded border border-stone-200 truncate">
                {referral.eligibility}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Info & Actions */}
        <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1 text-stone-500 font-medium">
            <User className="w-3.5 h-3.5 text-stone-400" />
            <span>Referrer: <strong className="text-stone-800">{referral.posted_by_name}</strong></span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/referrals/${referral.id}`}
              className="text-stone-500 hover:text-stone-900 font-bold flex items-center gap-0.5"
            >
              <span>Details</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>

            {referral.user_has_applied ? (
              <span className="px-3.5 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 font-bold border border-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Applied
              </span>
            ) : referral.status === "Open" ? (
              <button
                type="button"
                onClick={() => setApplyModalOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold transition shadow-xs"
              >
                Apply for Referral
              </button>
            ) : (
              <span className="px-3 py-1 rounded-xl bg-stone-100 text-stone-500 font-semibold border border-stone-200">
                Closed
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Apply Modal Dialog */}
      <ApplyReferralModal
        referral={referral}
        userResumes={userResumes}
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        onSuccess={onRefresh}
      />
    </>
  );
}
