"use client";

import React from "react";
import { FolderGit2, Download, CheckCircle2, FileText } from "lucide-react";

interface ResumeTemplateCardProps {
  title: string;
  category: string;
  description: string;
  downloadUrl: string;
}

export function ResumeTemplateCard({ title, category, description, downloadUrl }: ResumeTemplateCardProps) {
  return (
    <div className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-4 flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-200">
            {category}
          </span>
        </div>

        <h3 className="text-base font-extrabold text-stone-900 font-serif leading-snug">
          {title}
        </h3>

        <p className="text-xs text-stone-500 leading-relaxed font-medium">
          {description}
        </p>
      </div>

      <div className="pt-2 border-t border-stone-100">
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-rose-50 hover:text-[#991b1b] text-stone-800 text-xs font-bold transition flex items-center justify-center gap-1.5 border border-stone-200"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download ATS Template (.docx)</span>
        </a>
      </div>
    </div>
  );
}
