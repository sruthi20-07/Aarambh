"use client";

import React, { useState } from "react";
import { Upload, X, FileText, Video, Link as LinkIcon, HelpCircle, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { uploadResource, NoteSubject } from "@/app/actions/notes";

interface UploadResourceModalProps {
  subjects: NoteSubject[];
  onUploadSuccess: () => void;
}

export function UploadResourceModal({ subjects, onUploadSuccess }: UploadResourceModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [selectedType, setSelectedType] = useState<"pdf" | "video" | "link" | "pyq">("pdf");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const res = await uploadResource(formData);
    setLoading(false);

    if (!res.success) {
      setError(res.error || "Failed to upload resource. Please check inputs.");
    } else {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setIsOpen(false);
        onUploadSuccess();
      }, 1200);
    }
  };

  return (
    <>
      {/* Upload Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#991b1b] hover:bg-[#7f1d1d] active:bg-[#651717] text-white text-xs font-bold shadow-lg shadow-rose-950/20 transition-all group"
      >
        <Upload className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        <span>Upload Study Material</span>
      </button>

      {/* Modal Dialog Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-stone-200 relative space-y-5 my-auto max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 text-stone-400 hover:text-stone-600 p-1.5 rounded-xl hover:bg-stone-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-[#991b1b] flex items-center justify-center font-bold">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-stone-900 font-serif">
                  Upload Resource
                </h3>
                <p className="text-xs text-stone-500 font-medium">
                  Share notes, PYQs, lectures, or web links with your batch
                </p>
              </div>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Success Alert */}
            {success && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Resource uploaded successfully! Refreshing list...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Resource Title */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Resource Title
                </label>
                <input
                  name="title"
                  type="text"
                  placeholder="e.g. Unit 3 Operating Systems Lecture Notes"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900"
                  required
                />
              </div>

              {/* Resource Type Selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Resource Type
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: "pdf", label: "PDF", icon: FileText },
                    { id: "video", label: "Video", icon: Video },
                    { id: "link", label: "Link", icon: LinkIcon },
                    { id: "pyq", label: "PYQ", icon: HelpCircle },
                  ].map((t) => {
                    const Icon = t.icon;
                    const isSelected = selectedType === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedType(t.id as any)}
                        className={`p-2.5 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all border ${
                          isSelected
                            ? "bg-[#991b1b] text-white border-[#991b1b] shadow-sm"
                            : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>
                <input type="hidden" name="type" value={selectedType} />
              </div>

              {/* Subject Select Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Target Subject
                </label>
                <select
                  name="subject_id"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                  required
                >
                  <option value="">Select Subject</option>
                  {subjects.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.code ? `${sub.code} - ${sub.name}` : sub.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* URL Link Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Web Link / Drive URL
                </label>
                <input
                  name="link_url"
                  type="url"
                  placeholder="https://drive.google.com/... or https://youtube.com/..."
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-mono text-xs text-stone-900"
                />
              </div>

              {/* File Attachment Dropzone */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Attach PDF File (Optional)
                </label>
                <input
                  name="file"
                  type="file"
                  accept=".pdf,.doc,.docx,.ppt,.pptx"
                  className="w-full text-xs text-stone-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-stone-100 file:text-stone-700 hover:file:bg-stone-200 cursor-pointer"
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
                      <span>Uploading...</span>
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
