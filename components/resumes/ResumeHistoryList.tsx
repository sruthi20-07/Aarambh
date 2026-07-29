"use client";

import React, { useState } from "react";
import { ResumeRecord, setDefaultResume, deleteResume, downloadResume } from "@/app/actions/resumes";
import { ResumePreviewModal } from "@/components/resumes/ResumePreviewModal";
import { History, FileText, Eye, Download, Star, Trash2, Calendar, HardDrive, Loader2 } from "lucide-react";

interface ResumeHistoryListProps {
  resumes: ResumeRecord[];
  currentResumeId?: string;
  onRefresh: () => void;
}

export function ResumeHistoryList({ resumes, currentResumeId, onRefresh }: ResumeHistoryListProps) {
  const [previewResume, setPreviewResume] = useState<ResumeRecord | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  // Filter out older resumes (or show all with non-default status)
  const historyResumes = resumes.filter((r) => !r.is_default && r.id !== currentResumeId);

  if (historyResumes.length === 0) {
    return null;
  }

  const handleMakePrimary = async (resumeId: string) => {
    setLoadingId(resumeId);
    await setDefaultResume(resumeId);
    setLoadingId(null);
    onRefresh();
  };

  const handleDownload = async (r: ResumeRecord) => {
    setLoadingId(r.id);
    const res = await downloadResume(r.id);
    setLoadingId(null);

    if (res.download_url) {
      const link = document.createElement("a");
      link.href = res.download_url;
      link.target = "_blank";
      link.download = r.file_name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleDelete = async (resumeId: string) => {
    setLoadingId(resumeId);
    await deleteResume(resumeId);
    setLoadingId(null);
    onRefresh();
  };

  return (
    <>
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/80 shadow-md space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-extrabold text-stone-900 font-serif flex items-center gap-2">
            <History className="w-5 h-5 text-amber-700" />
            <span>Resume Version History ({historyResumes.length})</span>
          </h3>
          <p className="text-xs text-stone-500 font-medium">
            Previous versions of your uploaded resumes. You can set any version as primary or download archives.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {historyResumes.map((r) => {
            const formattedDate = new Date(r.uploaded_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            });
            const formattedSize = (r.file_size / (1024 * 1024)).toFixed(2) + " MB";

            return (
              <div
                key={r.id}
                className="p-4 rounded-2xl bg-[#faf6ef] border border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-stone-600 flex items-center justify-center font-bold shrink-0">
                    <FileText className="w-5 h-5 text-stone-500" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-stone-700 text-[11px]">
                        Version v{r.version}
                      </span>
                      <span className="text-stone-300">•</span>
                      <span className="text-stone-500 font-medium">{formattedDate}</span>
                    </div>
                    <h4 className="font-bold text-stone-900 truncate">{r.file_name}</h4>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewResume(r)}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 font-bold transition flex items-center gap-1 text-[11px]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownload(r)}
                    disabled={loadingId === r.id}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 font-bold transition flex items-center gap-1 text-[11px]"
                  >
                    {loadingId === r.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                    <span>Download</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMakePrimary(r.id)}
                    disabled={loadingId === r.id}
                    className="px-2.5 py-1.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 hover:bg-amber-200 font-bold transition flex items-center gap-1 text-[11px]"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-700 fill-amber-700" />
                    <span>Set Primary</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(r.id)}
                    disabled={loadingId === r.id}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition"
                    title="Delete Version"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ResumePreviewModal
        resume={previewResume}
        isOpen={!!previewResume}
        onClose={() => setPreviewResume(null)}
      />
    </>
  );
}
