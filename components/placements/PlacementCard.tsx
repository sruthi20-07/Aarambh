"use client";

import React, { useState } from "react";
import { Building2, Briefcase, User, Calendar, ChevronDown, ChevronUp, Star, CheckCircle2, XCircle, Clock, Lightbulb, HelpCircle } from "lucide-react";
import { PlacementExperience } from "@/app/actions/placements";

interface PlacementCardProps {
  experience: PlacementExperience;
}

export function PlacementCard({ experience }: PlacementCardProps) {
  const [expanded, setExpanded] = useState(false);

  const formattedDate = new Date(experience.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const getVerdictBadge = (verdict?: string) => {
    switch (verdict?.toLowerCase()) {
      case "selected":
        return "bg-emerald-100 text-emerald-900 border-emerald-300";
      case "rejected":
        return "bg-rose-100 text-rose-900 border-rose-300";
      case "waitlisted":
        return "bg-amber-100 text-amber-900 border-amber-300";
      default:
        return "bg-emerald-100 text-emerald-900 border-emerald-300";
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-4 flex flex-col justify-between">
      <div className="space-y-4">
        {/* Header Badges & Meta */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-stone-100">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 uppercase font-mono">
                <Building2 className="w-3.5 h-3.5 text-[#991b1b]" /> {experience.company_name}
              </span>

              {experience.ctc_lpa && (
                <span className="inline-flex items-center text-[11px] font-mono font-extrabold px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                  💰 {experience.ctc_lpa} LPA
                </span>
              )}

              {experience.job_type && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 border border-stone-200">
                  {experience.job_type}
                </span>
              )}

              {experience.offer_type && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 border border-stone-200">
                  {experience.offer_type}
                </span>
              )}
            </div>

            <h3 className="text-lg font-extrabold text-stone-900 font-serif leading-snug pt-1">
              {experience.role}
            </h3>
          </div>

          {/* Outcome & Difficulty Rating */}
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <span
              className={`text-[10px] font-extrabold uppercase font-mono px-3 py-1 rounded-full border shadow-2xs ${getVerdictBadge(
                experience.verdict
              )}`}
            >
              {experience.verdict || "Selected"}
            </span>

            <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-stone-600 text-[11px]">Difficulty: {experience.difficulty_rating || 3}/5</span>
            </div>
          </div>
        </div>

        {/* Round Details & Preview Snippet */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-[#991b1b]" /> Round Breakdown:
          </h4>
          <div className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium bg-[#faf6ef] p-4 rounded-2xl border border-stone-200/70 whitespace-pre-wrap">
            {expanded ? (
              experience.round_details
            ) : (
              <p className="line-clamp-3">{experience.round_details}</p>
            )}
          </div>
        </div>

        {/* Expanded Details: Questions Asked & Preparation Tips */}
        {expanded && (
          <div className="space-y-3 pt-2 border-t border-stone-100 animate-in fade-in duration-200">
            {experience.questions_asked && (
              <div className="space-y-1.5 p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                <h5 className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-amber-700" /> Specific Questions Asked:
                </h5>
                <p className="text-xs text-stone-800 leading-relaxed whitespace-pre-wrap font-medium">
                  {experience.questions_asked}
                </p>
              </div>
            )}

            {experience.preparation_tips && (
              <div className="space-y-1.5 p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                <h5 className="text-xs font-extrabold text-emerald-900 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-emerald-700" /> Advice & Preparation Tips:
                </h5>
                <p className="text-xs text-stone-800 leading-relaxed whitespace-pre-wrap font-medium">
                  {experience.preparation_tips}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Info & Expand Toggle */}
      <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <div className="flex items-center gap-2 text-stone-500">
          <User className="w-3.5 h-3.5 text-stone-400" />
          <span>Posted by: <strong className="text-stone-800">{experience.author_name}</strong></span>
          <span className="text-stone-300">•</span>
          <Calendar className="w-3.5 h-3.5 text-stone-400" />
          <span>{formattedDate}</span>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="inline-flex items-center gap-1 text-[#991b1b] hover:text-[#7f1d1d] transition font-bold"
        >
          <span>{expanded ? "Show Less" : "Read Full Experience"}</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
