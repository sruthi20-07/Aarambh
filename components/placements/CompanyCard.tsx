"use client";

import React from "react";
import Link from "next/link";
import { Building2, Award, Calendar, ExternalLink, GraduationCap, CheckCircle2 } from "lucide-react";
import { PlacementCompany } from "@/app/actions/placements";

interface CompanyCardProps {
  company: PlacementCompany;
}

export function CompanyCard({ company }: CompanyCardProps) {
  const formattedDeadline = company.application_deadline
    ? new Date(company.application_deadline).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : "Ongoing";

  return (
    <div className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-4 flex flex-col justify-between">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#faf6ef] border border-stone-200 text-[#991b1b] font-bold text-xl flex items-center justify-center shrink-0 overflow-hidden shadow-2xs">
              {company.logo_url ? (
                <img src={company.logo_url} alt={company.name} className="w-full h-full object-cover" />
              ) : (
                <span>{company.name.slice(0, 2).toUpperCase()}</span>
              )}
            </div>

            <div>
              <h3 className="text-base font-extrabold text-stone-900 font-serif leading-snug">
                {company.name}
              </h3>
              <p className="text-xs text-stone-500 font-medium">{company.industry || "Technology & Consulting"}</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-mono font-extrabold px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-300">
            {company.ctc_lpa} LPA
          </span>
        </div>

        {/* Role & Requirements */}
        <div className="p-3.5 rounded-2xl bg-[#faf6ef] border border-stone-200/80 space-y-2 text-xs">
          <div className="font-bold text-stone-800 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[#991b1b]" />
            <span>Role: {company.role_title}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-600 font-medium">
            <span className="bg-white px-2 py-0.5 rounded border border-stone-200">
              Min CGPA: <strong>{company.min_cgpa}</strong>
            </span>
            <span className="bg-white px-2 py-0.5 rounded border border-stone-200">
              Branches: <strong>{company.eligible_branches.join(", ")}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-2 flex items-center justify-between gap-2 border-t border-stone-100 text-xs font-semibold">
        <span className="text-stone-400 flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" /> Deadline: <strong className="text-stone-700">{formattedDeadline}</strong>
        </span>

        {company.apply_url ? (
          <a
            href={company.apply_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-bold transition shadow-xs"
          >
            <span>Apply Now</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <span className="text-stone-400 italic">Drive Completed</span>
        )}
      </div>
    </div>
  );
}
