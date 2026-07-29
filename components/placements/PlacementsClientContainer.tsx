"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PlacementCard } from "@/components/placements/PlacementCard";
import { ShareExperienceModal } from "@/components/placements/ShareExperienceModal";
import { PlacementExperience } from "@/app/actions/placements";
import { Search, Building2, FileText, Filter } from "lucide-react";

interface PlacementsClientContainerProps {
  initialExperiences: PlacementExperience[];
}

export function PlacementsClientContainer({ initialExperiences }: PlacementsClientContainerProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [verdictFilter, setVerdictFilter] = useState<string>("all");
  const [jobTypeFilter, setJobTypeFilter] = useState<string>("all");

  const filteredExperiences = initialExperiences.filter((exp) => {
    // 1. Search Query
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      exp.company_name.toLowerCase().includes(query) ||
      exp.role.toLowerCase().includes(query) ||
      exp.round_details.toLowerCase().includes(query) ||
      (exp.questions_asked && exp.questions_asked.toLowerCase().includes(query));

    // 2. Verdict Filter
    const matchesVerdict =
      verdictFilter === "all" ||
      (exp.verdict && exp.verdict.toLowerCase() === verdictFilter.toLowerCase());

    // 3. Job Type Filter
    const matchesJobType =
      jobTypeFilter === "all" ||
      (exp.job_type && exp.job_type.toLowerCase() === jobTypeFilter.toLowerCase());

    return matchesSearch && matchesVerdict && matchesJobType;
  });

  const handleRefresh = () => {
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {/* Header Search & Share Bar */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-stone-100">
          <div className="space-y-0.5">
            <h2 className="text-lg font-extrabold text-stone-900 font-serif">
              Campus Placement Experiences ({initialExperiences.length})
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              Verified interview question archives, test patterns, and preparation advice
            </p>
          </div>

          <ShareExperienceModal onSuccess={handleRefresh} />
        </div>

        {/* Search & Filters Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by company (TCS, Infosys), role, or questions asked..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-[#faf6ef] border border-stone-200 focus:border-[#991b1b] outline-none font-medium text-stone-900"
            />
          </div>

          {/* Verdict Filter */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                value={verdictFilter}
                onChange={(e) => setVerdictFilter(e.target.value)}
                className="pl-3 pr-8 py-2.5 rounded-xl text-xs font-semibold bg-stone-50 border border-stone-300 text-stone-700 outline-none cursor-pointer appearance-none"
              >
                <option value="all">All Verdicts</option>
                <option value="selected">Selected 🎉</option>
                <option value="rejected">Rejected</option>
                <option value="waitlisted">Waitlisted</option>
              </select>
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">
                ▼
              </div>
            </div>

            {/* Job Type Filter */}
            <div className="relative">
              <select
                value={jobTypeFilter}
                onChange={(e) => setJobTypeFilter(e.target.value)}
                className="pl-3 pr-8 py-2.5 rounded-xl text-xs font-semibold bg-stone-50 border border-stone-300 text-stone-700 outline-none cursor-pointer appearance-none"
              >
                <option value="all">All Job Types</option>
                <option value="full time">Full Time</option>
                <option value="internship">Internship</option>
              </select>
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">
                ▼
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-stone-900 font-serif">
            {searchQuery || verdictFilter !== "all" || jobTypeFilter !== "all"
              ? `Filtered Stories (${filteredExperiences.length})`
              : `Recent Campus Interview Stories (${filteredExperiences.length})`}
          </h3>
        </div>

        {filteredExperiences.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredExperiences.map((exp) => (
              <PlacementCard key={exp.id} experience={exp} />
            ))}
          </div>
        ) : (
          <div className="py-12 px-4 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-3">
            <Building2 className="w-8 h-8 text-stone-400 mx-auto" />
            <div className="space-y-1 max-w-xs mx-auto">
              <p className="font-bold text-stone-900 text-sm">No Interview Stories Found</p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Be the first Vishnuite to share your interview story or campus recruitment experience!
              </p>
            </div>
            <ShareExperienceModal onSuccess={handleRefresh} />
          </div>
        )}
      </div>
    </div>
  );
}
