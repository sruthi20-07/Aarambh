"use client";

import React from "react";
import { FileText, Video, ExternalLink, HelpCircle, Download, User, Calendar, ArrowUpRight } from "lucide-react";
import { NoteResource } from "@/app/actions/notes";

interface ResourceCardProps {
  resource: NoteResource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const getTypeBadge = (type: string) => {
    switch (type.toLowerCase()) {
      case "pdf":
        return {
          label: "PDF Document",
          icon: FileText,
          bg: "bg-rose-50 border-rose-200 text-rose-800",
          iconBg: "bg-rose-100 text-rose-700",
        };
      case "video":
        return {
          label: "Video Lecture",
          icon: Video,
          bg: "bg-purple-50 border-purple-200 text-purple-800",
          iconBg: "bg-purple-100 text-purple-700",
        };
      case "pyq":
        return {
          label: "PYQ Paper",
          icon: HelpCircle,
          bg: "bg-amber-50 border-amber-200 text-amber-900",
          iconBg: "bg-amber-100 text-amber-800",
        };
      case "link":
      default:
        return {
          label: "Web Resource",
          icon: ExternalLink,
          bg: "bg-sky-50 border-sky-200 text-sky-800",
          iconBg: "bg-sky-100 text-sky-700",
        };
    }
  };

  const badge = getTypeBadge(resource.type);
  const IconComponent = badge.icon;

  const formattedDate = new Date(resource.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="p-5 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-3 flex flex-col justify-between group">
      <div className="space-y-2.5">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border ${badge.bg}`}
          >
            <IconComponent className="w-3.5 h-3.5" />
            <span>{badge.label}</span>
          </span>

          <span className="text-[10px] font-mono font-extrabold text-[#991b1b] bg-rose-50 border border-rose-100 px-2 py-0.5 rounded">
            {resource.subject?.code || "SUB"}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-stone-900 group-hover:text-[#991b1b] transition-colors leading-snug line-clamp-2 font-serif">
          {resource.title}
        </h3>

        {/* Subject Name */}
        <p className="text-xs text-stone-500 font-medium">
          Subject: <span className="text-stone-700 font-semibold">{resource.subject?.name}</span>
        </p>
      </div>

      {/* Footer Info & Action Button */}
      <div className="pt-3 border-t border-stone-100 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-stone-400 font-medium">
          <span className="flex items-center gap-1">
            <User className="w-3 h-3 text-stone-400" />
            {resource.uploader_name || "SVECW Student"}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-stone-400" />
            {formattedDate}
          </span>
        </div>

        <a
          href={resource.file_url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-4 rounded-xl bg-[#faf6ef] hover:bg-[#991b1b] text-stone-800 hover:text-white font-bold text-xs border border-stone-200 hover:border-[#991b1b] transition-all flex items-center justify-center gap-1.5 shadow-2xs group/btn"
        >
          <span>Open Resource</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}
