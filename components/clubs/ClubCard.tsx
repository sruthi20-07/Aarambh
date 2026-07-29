"use client";

import React from "react";
import Link from "next/link";
import { Users, Code, Award, Sparkles, UserPlus, ArrowRight } from "lucide-react";
import { ClubItem } from "@/app/actions/clubs";

interface ClubCardProps {
  club: ClubItem;
}

export function ClubCard({ club }: ClubCardProps) {
  const isTechnical = club.category === "technical";

  return (
    <Link
      href={`/clubs/${club.id}`}
      className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-xl hover:border-purple-300 transition-all space-y-4 flex flex-col justify-between group cursor-pointer"
    >
      <div className="space-y-3">
        {/* Badges & Recruiting Tag */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border ${
              isTechnical
                ? "bg-purple-50 border-purple-200 text-purple-800"
                : "bg-amber-50 border-amber-200 text-amber-900"
            }`}
          >
            {isTechnical ? <Code className="w-3.5 h-3.5" /> : <Award className="w-3.5 h-3.5" />}
            <span>{isTechnical ? "Technical Club" : "Non-Technical"}</span>
          </span>

          {club.is_recruiting && (
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 uppercase font-mono shadow-2xs animate-pulse">
              <UserPlus className="w-3 h-3" /> Recruiting
            </span>
          )}
        </div>

        {/* Logo / Avatar & Club Name */}
        <div className="flex items-center gap-3 pt-1">
          <div className="w-12 h-12 rounded-2xl bg-[#faf6ef] border border-stone-200 flex items-center justify-center text-lg font-bold text-[#991b1b] shrink-0 overflow-hidden shadow-xs">
            {club.logo_url ? (
              <img src={club.logo_url} alt={club.name} className="w-full h-full object-cover" />
            ) : (
              <span>{club.name.slice(0, 2).toUpperCase()}</span>
            )}
          </div>
          <div>
            <h3 className="text-base font-extrabold text-stone-900 group-hover:text-[#991b1b] transition-colors leading-tight font-serif">
              {club.name}
            </h3>
            <span className="text-xs text-stone-500 font-medium">SVECW Campus Body</span>
          </div>
        </div>

        {/* Description Snippet */}
        {club.description && (
          <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
            {club.description}
          </p>
        )}
      </div>

      {/* Footer CTA */}
      <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-[#991b1b]">
        <span>Explore Activities & Roster</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
