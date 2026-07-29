"use client";

import React, { useState } from "react";
import { ResumeRecord, deleteResume, replaceResume, downloadResume } from "@/app/actions/resumes";
import { ResumePreviewModal } from "@/components/resumes/ResumePreviewModal";
import {
  FileText,
  Eye,
  Download,
  RefreshCw,
  Trash2,
  CheckCircle2,
  Calendar,
  HardDrive,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface CurrentResumeCardProps {
  resume: ResumeRecord | null;
  onRefresh: () => void;
}

export function CurrentResumeCard({ resume, onRefresh }: CurrentResumeCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [replacing, setReplacing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmReplace, setConfirmReplace] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  if (!resume) return null;

  const formattedSize = (resume.file_size / (1024 * 1024)).toFixed(2) + " MB";
  const formattedUploadDate = new Date(resume.uploaded_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const formattedUpdatedDate = new Date(resume.updated_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const handleDownload = async () => {
    setDownloading(true);
    setActionError(null);
    const res = await downloadResume(resume.id);
    setDownloading(false);

    if (res.download_url) {
      const link = document.createElement("a");
      link.href = res.download_url;
      link.target = "_blank";
      link.download = resume.file_name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setActionError(res.error || "Failed to trigger download.");
    }
  };

  const handleReplaceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    setReplacing(true);
    setActionError(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    const res = await replaceResume(resume.id, formData);
    setReplacing(false);

    if (res.success) {
      setConfirmReplace(false);
      setSelectedFile(null);
      onRefresh();
    } else {
      setActionError(res.error || "Failed to replace resume.");
    }
  };

  const handleDeleteSubmit = async () => {
    setDeleting(true);
    setActionError(null);
    const res = await deleteResume(resume.id);
    setDeleting(false);

    if (res.success) {
      setConfirmDelete(false);
      onRefresh();
    } else {
      setActionError(res.error || "Failed to delete resume.");
    }
  };

  return (
    <>
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/80 shadow-md space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-[#991b1b] flex items-center justify-center font-bold shrink-0 shadow-2xs">
              <FileText className="w-7 h-7" />
            </div>

            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Primary Placement Resume
                </span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 border border-stone-200">
                  Version v{resume.version}
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-stone-900 font-serif leading-snug truncate">
                {resume.file_name}
              </h3>
            </div>
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition flex items-center gap-1.5"
            >
              <Eye className="w-4 h-4 text-stone-600" />
              <span>Preview</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="px-3.5 py-2 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs disabled:opacity-70"
            >
              {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium text-stone-600">
          <div className="p-3 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
            <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
              <Calendar className="w-3 h-3 text-amber-700" /> Upload Date
            </span>
            <p className="font-bold text-stone-900">{formattedUploadDate}</p>
          </div>

          <div className="p-3 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
            <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
              <Calendar className="w-3 h-3 text-amber-700" /> Last Updated
            </span>
            <p className="font-bold text-stone-900">{formattedUpdatedDate}</p>
          </div>

          <div className="p-3 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
            <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
              <HardDrive className="w-3 h-3 text-amber-700" /> File Size
            </span>
            <p className="font-bold text-stone-900">{formattedSize}</p>
          </div>

          <div className="p-3 rounded-2xl bg-[#faf6ef] border border-stone-200 space-y-1">
            <span className="text-stone-400 text-[10px] uppercase font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Status
            </span>
            <p className="font-bold text-emerald-700">Active & Ready</p>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmReplace(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold transition flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-700" />
              <span>Replace Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 font-bold transition flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              <span>Delete</span>
            </button>
          </div>

          <span className="text-[11px] text-stone-400 font-medium">
            Used across all campus drives & alumni referral requests
          </span>
        </div>

        {actionError && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{actionError}</span>
          </div>
        )}
      </div>

      {/* PDF Preview Dialog */}
      <ResumePreviewModal
        resume={resume}
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />

      {/* Confirmation Modal: Replace Resume */}
      {confirmReplace && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-stone-200 space-y-4">
            <h4 className="text-lg font-extrabold text-stone-900 font-serif">
              Replace Active Resume
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed font-medium">
              Select a new PDF resume file to replace <strong>{resume.file_name}</strong>.
            </p>

            <form onSubmit={handleReplaceSubmit} className="space-y-4">
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-stone-600 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#991b1b] file:text-white hover:file:bg-[#7f1d1d] cursor-pointer"
                required
              />

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmReplace(false)}
                  className="flex-1 py-2 text-xs font-semibold rounded-xl border border-stone-300 text-stone-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={replacing || !selectedFile}
                  className="flex-1 py-2 text-xs font-semibold rounded-xl bg-[#991b1b] text-white flex items-center justify-center gap-1 disabled:opacity-50"
                >
                  {replacing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>Confirm Replace</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal: Delete Resume */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-stone-200 space-y-4">
            <h4 className="text-lg font-extrabold text-rose-900 font-serif">
              Delete Resume Version?
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed font-medium">
              Are you sure you want to delete <strong>{resume.file_name}</strong>? This action cannot be undone.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="flex-1 py-2 text-xs font-semibold rounded-xl border border-stone-300 text-stone-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteSubmit}
                disabled={deleting}
                className="flex-1 py-2 text-xs font-semibold rounded-xl bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center gap-1 disabled:opacity-50"
              >
                {deleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>Yes, Delete</span>}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
