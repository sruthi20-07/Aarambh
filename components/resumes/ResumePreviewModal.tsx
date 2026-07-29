"use client";

import React from "react";
import { X, ExternalLink, Download, FileText } from "lucide-react";
import { ResumeRecord } from "@/app/actions/resumes";

interface ResumePreviewModalProps {
  resume: ResumeRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ResumePreviewModal({ resume, isOpen, onClose }: ResumePreviewModalProps) {
  if (!isOpen || !resume) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-4xl h-[85vh] shadow-2xl border border-stone-200 flex flex-col overflow-hidden relative">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-white border-b border-stone-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold shrink-0">
              <FileText className="w-5 h-5 text-[#991b1b]" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-extrabold text-stone-900 font-serif truncate">
                {resume.file_name}
              </h3>
              <p className="text-xs text-stone-500 font-medium truncate">
                Version v{resume.version} • {new Date(resume.uploaded_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={resume.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition flex items-center gap-1"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF Viewer Body */}
        <div className="flex-1 bg-stone-100 relative">
          <iframe
            src={`${resume.file_url}#toolbar=0&navpanes=0`}
            title={resume.file_name}
            className="w-full h-full border-none"
          />
        </div>
      </div>
    </div>
  );
}
