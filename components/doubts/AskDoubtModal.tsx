"use client";

import React, { useState } from "react";
import { Plus, X, MessageSquare, UserX, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { createDoubt, DoubtSubject } from "@/app/actions/doubts";

interface AskDoubtModalProps {
  subjects: DoubtSubject[];
  onSuccess: () => void;
}

export function AskDoubtModal({ subjects, onSuccess }: AskDoubtModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    formData.set("is_anonymous", isAnonymous ? "true" : "false");

    const res = await createDoubt(formData);
    setLoading(false);

    if (!res.success) {
      setError(res.error || "Failed to post question. Please try again.");
    } else {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setIsOpen(false);
        onSuccess();
      }, 1200);
    }
  };

  return (
    <>
      {/* Ask Doubt Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#991b1b] hover:bg-[#7f1d1d] active:bg-[#651717] text-white text-xs font-bold shadow-lg shadow-rose-950/20 transition-all group"
      >
        <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
        <span>Ask a Doubt</span>
      </button>

      {/* Modal Dialog */}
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
              <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-800 flex items-center justify-center font-bold">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-stone-900 font-serif">
                  Ask a Question
                </h3>
                <p className="text-xs text-stone-500 font-medium">
                  Seek guidance from senior Vishnuites & department peers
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
                <span>Question posted successfully! Refreshing board...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Question Title */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Question Title / Short Summary
                </label>
                <input
                  name="title"
                  type="text"
                  placeholder="e.g. How to resolve segmentation fault in binary tree traversal?"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900"
                  required
                />
              </div>

              {/* Subject Select */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Related Subject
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

              {/* Question Description */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Detailed Explanation (Optional)
                </label>
                <textarea
                  name="description"
                  rows={4}
                  placeholder="Provide any code snippets, test cases, or context so peers can assist you effectively..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900 resize-y"
                />
              </div>

              {/* Post Anonymously Toggle */}
              <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <UserX className="w-5 h-5 text-amber-800 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-stone-900 block">Post Anonymously</span>
                    <span className="text-[11px] text-stone-600 block">Hide your name and profile details on this question</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAnonymous(!isAnonymous)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center ${
                    isAnonymous ? "bg-[#991b1b] justify-end" : "bg-stone-300 justify-start"
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
                </button>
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
                      <span>Posting...</span>
                    </>
                  ) : (
                    <span>Post Question</span>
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
