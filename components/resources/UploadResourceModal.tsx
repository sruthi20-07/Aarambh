"use client";

import React, { useState } from "react";
import { Plus, X, Upload, BookOpen, Link as LinkIcon, FileText, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { uploadPlacementResource } from "@/app/actions/placement_resources";

interface UploadResourceModalProps {
  onSuccess: () => void;
}

export function UploadResourceModal({ onSuccess }: UploadResourceModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [uploadType, setUploadType] = useState<"file" | "link">("file");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await uploadPlacementResource(formData);
    setLoading(false);

    if (!res.success) {
      setError(res.error || "Failed to upload resource.");
    } else {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setIsOpen(false);
        onSuccess();
      }, 1000);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#991b1b] hover:bg-[#7f1d1d] active:bg-[#651717] text-white text-xs font-bold shadow-lg shadow-rose-950/20 transition-all group"
      >
        <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
        <span>Upload Placement Resource</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-stone-200 relative space-y-5 my-auto max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 text-stone-400 hover:text-stone-600 p-1.5 rounded-xl hover:bg-stone-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5 text-[#991b1b]" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-stone-900 font-serif">
                  Upload Placement Study Material
                </h3>
                <p className="text-xs text-stone-500 font-medium">
                  Share notes, OA question papers, coding roadmaps, or YouTube playlists with campus seniors
                </p>
              </div>
            </div>

            {/* Upload Mode Selector */}
            <div className="flex items-center gap-2 p-1 rounded-xl bg-stone-100 border border-stone-200 text-xs font-bold">
              <button
                type="button"
                onClick={() => setUploadType("file")}
                className={`flex-1 py-1.5 rounded-lg transition flex items-center justify-center gap-1.5 ${
                  uploadType === "file"
                    ? "bg-white text-[#991b1b] shadow-2xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Document File (PDF/PPT/ZIP &le; 20MB)</span>
              </button>
              <button
                type="button"
                onClick={() => setUploadType("link")}
                className={`flex-1 py-1.5 rounded-lg transition flex items-center justify-center gap-1.5 ${
                  uploadType === "link"
                    ? "bg-white text-[#991b1b] shadow-2xs"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                <LinkIcon className="w-3.5 h-3.5" />
                <span>External Link (YouTube / Drive)</span>
              </button>
            </div>

            {/* Alerts */}
            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Resource published successfully! Refreshing...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Resource Title */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Resource Title *
                </label>
                <input
                  name="title"
                  type="text"
                  placeholder="e.g. TCS NQT 2026 Aptitude & Coding OA Questions"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                  required
                />
              </div>

              {/* Category & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Category *
                  </label>
                  <select
                    name="category"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                    required
                  >
                    <option value="Aptitude Material">Aptitude Material</option>
                    <option value="DSA Sheets">DSA Sheets</option>
                    <option value="Core Subjects">Core Subjects (DBMS/OS/CN)</option>
                    <option value="Resume Templates">Resume Templates</option>
                    <option value="Interview Preparation PDFs">Interview Preparation PDFs</option>
                    <option value="HR Questions">HR Questions</option>
                    <option value="OA Preparation">OA Preparation</option>
                    <option value="YouTube Playlist">YouTube Playlist</option>
                    <option value="Website">Website Link</option>
                    <option value="Google Drive Folder">Google Drive Folder</option>
                    <option value="Previous Placement Papers">Previous Placement Papers</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Target Company (Optional)
                  </label>
                  <input
                    name="company_name"
                    type="text"
                    placeholder="e.g. TCS, Infosys, Deloitte, General"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                  />
                </div>
              </div>

              {/* Difficulty */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Difficulty Level
                </label>
                <select
                  name="difficulty"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                >
                  <option value="Medium">Medium</option>
                  <option value="Easy">Easy</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              {/* File Upload or External URL */}
              {uploadType === "file" ? (
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Document File (PDF, PPT, DOCX, ZIP &le; 20MB)
                  </label>
                  <input
                    name="file"
                    type="file"
                    accept=".pdf,.ppt,.pptx,.doc,.docx,.zip,.rar"
                    className="w-full text-xs text-stone-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#991b1b] file:text-white hover:file:bg-[#7f1d1d] cursor-pointer"
                  />
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    External Link URL *
                  </label>
                  <input
                    name="external_url"
                    type="url"
                    placeholder="https://youtube.com/playlist?list=... or Google Drive URL"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                    required={uploadType === "link"}
                  />
                </div>
              )}

              {/* Description */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Description / Topic Summary
                </label>
                <textarea
                  name="description"
                  rows={3}
                  placeholder="Provide a brief summary of what this study guide or question paper contains..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900 resize-y"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 py-2.5 text-xs font-semibold rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2.5 text-xs font-semibold rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white flex items-center justify-center gap-1.5 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Publishing...</span>
                    </>
                  ) : (
                    <span>Publish Resource</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
