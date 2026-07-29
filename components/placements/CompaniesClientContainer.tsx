"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PlacementCompany } from "@/app/actions/placements";
import { Search, Building2, Award, Calendar, ArrowUpDown, Filter, ExternalLink, FileText, ChevronRight } from "lucide-react";

interface CompaniesClientContainerProps {
  initialCompanies: PlacementCompany[];
}

export function CompaniesClientContainer({ initialCompanies }: CompaniesClientContainerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active">("all");
  const [sortBy, setSortBy] = useState<"ctc_desc" | "name_asc">("ctc_desc");

  // Extract unique industries for filter dropdown
  const industries = Array.from(
    new Set(initialCompanies.map((c) => c.industry).filter(Boolean))
  ) as string[];

  // Filter & Sort Logic
  const filteredCompanies = initialCompanies
    .filter((c) => {
      // 1. Search Query
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        c.name.toLowerCase().includes(query) ||
        c.role_title.toLowerCase().includes(query) ||
        (c.industry && c.industry.toLowerCase().includes(query));

      // 2. Industry Filter
      const matchesIndustry =
        selectedIndustry === "all" || c.industry === selectedIndustry;

      // 3. Status Filter
      const matchesStatus = statusFilter === "all" || c.is_active;

      return matchesSearch && matchesIndustry && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "ctc_desc") {
        return b.ctc_lpa - a.ctc_lpa;
      }
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="space-y-6">
      {/* Search, Filter & Sort Controls */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search companies by name, role (e.g. SDE, SDE-1), or industry..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-[#faf6ef] border border-stone-200 focus:border-[#991b1b] outline-none font-medium text-stone-900"
            />
          </div>

          {/* Industry Filter */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="pl-3 pr-8 py-2.5 rounded-xl text-xs font-semibold bg-stone-50 border border-stone-300 text-stone-700 outline-none cursor-pointer appearance-none"
              >
                <option value="all">All Industries</option>
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">
                ▼
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="pl-3 pr-8 py-2.5 rounded-xl text-xs font-semibold bg-stone-50 border border-stone-300 text-stone-700 outline-none cursor-pointer appearance-none"
              >
                <option value="ctc_desc">Sort: Package (High → Low)</option>
                <option value="name_asc">Sort: Name (A → Z)</option>
              </select>
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">
                ▼
              </div>
            </div>
          </div>
        </div>

        {/* Quick Filter Badges */}
        <div className="flex items-center gap-2 pt-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`px-3 py-1 rounded-xl transition border ${
              statusFilter === "all"
                ? "bg-[#991b1b] text-white border-[#991b1b]"
                : "bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200"
            }`}
          >
            All Recruiters ({initialCompanies.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("active")}
            className={`px-3 py-1 rounded-xl transition border ${
              statusFilter === "active"
                ? "bg-[#991b1b] text-white border-[#991b1b]"
                : "bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200"
            }`}
          >
            🔥 Active Drives ({initialCompanies.filter((c) => c.is_active).length})
          </button>
        </div>
      </div>

      {/* Companies Cards Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-stone-900 font-serif">
            {searchQuery || selectedIndustry !== "all" || statusFilter !== "all"
              ? `Filtered Companies (${filteredCompanies.length})`
              : `All Campus Recruiters (${filteredCompanies.length})`}
          </h3>
        </div>

        {filteredCompanies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCompanies.map((company) => {
              const formattedDeadline = company.application_deadline
                ? new Date(company.application_deadline).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                : "Ongoing";

              return (
                <div
                  key={company.id}
                  className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-4 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    {/* Top Row: Logo, Name & Package */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-2xl bg-[#faf6ef] border border-stone-200 text-[#991b1b] font-bold text-xl flex items-center justify-center shrink-0 overflow-hidden shadow-2xs group-hover:scale-105 transition-transform">
                          {company.logo_url ? (
                            <img src={company.logo_url} alt={company.name} className="w-full h-full object-cover" />
                          ) : (
                            <span>{company.name.slice(0, 2).toUpperCase()}</span>
                          )}
                        </div>

                        <div className="min-w-0">
                          <h4 className="text-base font-extrabold text-stone-900 font-serif leading-snug truncate group-hover:text-[#991b1b] transition">
                            {company.name}
                          </h4>
                          <p className="text-xs text-stone-500 font-medium truncate">
                            {company.industry || "Technology Recruiter"}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-mono font-extrabold px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-300 shrink-0">
                        {company.ctc_lpa} LPA
                      </span>
                    </div>

                    {/* Role & Requirements Details */}
                    <div className="p-3.5 rounded-2xl bg-[#faf6ef] border border-stone-200/80 space-y-2 text-xs">
                      <div className="font-bold text-stone-800 flex items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1.5 truncate">
                          <Award className="w-3.5 h-3.5 text-[#991b1b] shrink-0" />
                          <span className="truncate">Role: {company.role_title}</span>
                        </div>

                        {/* Status Badge */}
                        <span
                          className={`text-[10px] font-extrabold font-mono uppercase px-2 py-0.5 rounded-md border shrink-0 ${
                            company.is_active
                              ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                              : "bg-stone-200 text-stone-600 border-stone-300"
                          }`}
                        >
                          {company.is_active ? "Active" : "Closed"}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-600 font-medium">
                        <span className="bg-white px-2 py-0.5 rounded border border-stone-200">
                          Min CGPA: <strong>{company.min_cgpa}</strong>
                        </span>
                        <span className="bg-white px-2 py-0.5 rounded border border-stone-200 truncate">
                          Branches: <strong>{company.eligible_branches.join(", ")}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Row: Number of Experiences & Link to /placements/companies/[id] */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1 text-stone-500 font-semibold">
                      <FileText className="w-3.5 h-3.5 text-amber-700" />
                      <span>{company.experiences_count || 0} Experiences</span>
                    </div>

                    <Link
                      href={`/placements/companies/${company.id}`}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-bold transition shadow-xs"
                    >
                      <span>View Company</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-2">
            <Building2 className="w-8 h-8 text-stone-400 mx-auto" />
            <p className="font-bold text-stone-800 text-sm">No Recruiters Matched Your Search</p>
            <p className="text-xs text-stone-500">
              Try adjusting your search keywords, industry dropdown, or status filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
