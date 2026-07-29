"use client";

import React from "react";
import { Users, ShieldCheck, User } from "lucide-react";
import { ClubMember } from "@/app/actions/clubs";

interface ClubMemberListProps {
  members: ClubMember[];
}

export function ClubMemberList({ members }: ClubMemberListProps) {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-md space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-stone-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-rose-100 text-[#991b1b] flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-stone-900 font-serif">
              Club Members & Leadership
            </h3>
            <p className="text-xs text-stone-500 font-medium">
              Student Leads, Coordinators, and Active Members
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-stone-600 bg-stone-100 px-3 py-1 rounded-full border border-stone-200">
          {members.length} {members.length === 1 ? "Member" : "Members"}
        </span>
      </div>

      {members.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {members.map((m, idx) => {
            const isLead = (m.role || "").toLowerCase().includes("lead") || (m.role || "").toLowerCase().includes("president");

            return (
              <div
                key={m.id || idx}
                className={`p-4 rounded-2xl border transition-all flex items-center gap-3 ${
                  isLead
                    ? "bg-rose-50/70 border-rose-200/90 shadow-2xs"
                    : "bg-[#faf6ef] border-stone-200/70"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                  isLead ? "bg-[#991b1b] text-white" : "bg-white text-stone-700 border border-stone-200"
                }`}>
                  {isLead ? <ShieldCheck className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-stone-900 truncate">
                    {m.member_name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-stone-500 font-medium">
                    <span className={`font-semibold ${isLead ? "text-[#991b1b]" : "text-stone-600"}`}>
                      {m.role || "Member"}
                    </span>
                    {m.roll_number && (
                      <span className="font-mono text-stone-400">({m.roll_number})</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-8 text-center bg-[#faf6ef] rounded-2xl border border-dashed border-stone-300 space-y-1">
          <Users className="w-6 h-6 text-stone-400 mx-auto" />
          <p className="text-xs font-bold text-stone-700">No Member Roster Listed Yet</p>
        </div>
      )}
    </div>
  );
}
