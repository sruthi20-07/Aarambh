"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReferralRecord } from "@/app/actions/referrals";
import { PostReferralModal } from "@/components/referrals/PostReferralModal";
import { ReferralCard } from "@/components/referrals/ReferralCard";
import { Search, Building2, Briefcase, MapPin, Users, CheckCircle2, ArrowRight } from "lucide-react";

interface ReferralsClientContainerProps {
  initialReferrals: ReferralRecord[];
  userResumes: any[];
}

export function ReferralsClientContainer({
  initialReferrals,
  userResumes,
}: ReferralsClientContainerProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [companyFilter, setCompanyFilter] = useState<string>("all");
  const [jobTypeFilter, setJobTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const companies = Array.from(new Set(initialReferrals.map((r) => r.company_name))).filter(Boolean);

  const filteredReferrals = initialReferrals.filter((r) => {
    // 1. Search Query
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      r.company_name.toLowerCase().includes(query) ||
      r.role.toLowerCase().includes(query) ||
      r.location.toLowerCase().includes(query) ||
      (r.description && r.description.toLowerCase().includes(query));

    // 2. Company Filter
    const matchesCompany = companyFilter === "all" || r.company_name === companyFilter;

    // 3. Job Type Filter
    const matchesJobType =
      jobTypeFilter === "all" ||
      r.job_type.toLowerCase().includes(jobTypeFilter.toLowerCase());

    // 4. Status Filter
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "open" ? r.status === "Open" : r.status !== "Open");

    return matchesSearch && matchesCompany && matchesJobType && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Top Search, Filters & Action Bar */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-stone-100">
          <div className="space-y-0.5">
            <h2 className="text-lg font-extrabold text-stone-900 font-serif">
              Alumni & Senior Job Referrals ({initialReferrals.length})
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              Direct job and internship referral requests verified by SVECW seniors and alumni
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/referrals/my-applications"
              className="px-3.5 py-2.5 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition flex items-center gap-1.5"
            >
              <span>My Applications</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <PostReferralModal onSuccess={() => router.refresh()} />
          </div>
        </div>

        {/* Filters Controls Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by company (Google, TCS), role, or location..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-[#faf6ef] border border-stone-200 focus:border-[#991b1b] outline-none font-medium text-stone-900"
            />
          </div>

          {/* Company Dropdown */}
          <div className="relative">
            <select
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              className="w-full pl-3 pr-7 py-2.5 rounded-xl text-xs font-semibold bg-stone-50 border border-stone-300 text-stone-700 outline-none cursor-pointer appearance-none truncate"
            >
              <option value="all">All Companies</option>
              {companies.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">
              ▼
            </div>
          </div>

          {/* Job Type Dropdown */}
          <div className="relative">
            <select
              value={jobTypeFilter}
              onChange={(e) => setJobTypeFilter(e.target.value)}
              className="w-full pl-3 pr-7 py-2.5 rounded-xl text-xs font-semibold bg-stone-50 border border-stone-300 text-stone-700 outline-none cursor-pointer appearance-none truncate"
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

      {/* REFERRAL CARDS FEED */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-stone-900 font-serif">
            {searchQuery || companyFilter !== "all" || jobTypeFilter !== "all"
              ? `Filtered Referral Openings (${filteredReferrals.length})`
              : `Active Referral Openings (${filteredReferrals.length})`}
          </h3>
        </div>

        {filteredReferrals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredReferrals.map((ref) => (
              <ReferralCard
                key={ref.id}
                referral={ref}
                userResumes={userResumes}
                onRefresh={() => router.refresh()}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-3">
            <Building2 className="w-8 h-8 text-stone-400 mx-auto" />
            <div className="space-y-1 max-w-xs mx-auto">
              <p className="font-bold text-stone-900 text-sm">No Referral Postings Available Yet</p>
              <p className="text-xs text-stone-500">
                Be the first senior or alumnus to post a job referral for SVECW students!
              </p>
            </div>
            <PostReferralModal onSuccess={() => router.refresh()} />
          </div>
        )}
      </div>
    </div>
  );
}
