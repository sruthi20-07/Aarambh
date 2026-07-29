"use client";

import React, { useState } from "react";
import { Plus, X, Users, Loader2, AlertCircle, CheckCircle2, Link as LinkIcon } from "lucide-react";
import { createReferralRequest } from "@/app/actions/placements";

interface ReferralRequestModalProps {
  onSuccess: () => void;
}

export function ReferralRequestModal({ onSuccess }: ReferralRequestModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await createReferralRequest(formData);
    setLoading(false);

    if (!res.success) {
      setError(res.error || "Failed to post referral request.");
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
        <span>Request Alumni Referral</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-stone-200 relative space-y-5 my-auto max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 text-stone-400 hover:text-stone-600 p-1.5 rounded-xl hover:bg-stone-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                <Users className="w-5 h-5 text-[#991b1b]" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-stone-900 font-serif">
                  Request Alumni Referral
                </h3>
                <p className="text-xs text-stone-500 font-medium">
                  Connect with SVECW graduates at top tech companies
                </p>
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Referral request published! Refreshing board...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Target Company
                </label>
                <input
                  name="target_company"
                  type="text"
                  placeholder="e.g. Google, Microsoft, Amazon"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Role Title & Job ID
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    name="role_title"
                    type="text"
                    placeholder="e.g. Software Engineer SDE-1"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900"
                    required
                  />
                  <input
                    name="job_id"
                    type="text"
                    placeholder="Job Req ID (Optional)"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Public Resume Link (Drive / LinkedIn)
                </label>
                <input
                  name="resume_url"
                  type="url"
                  placeholder="https://drive.google.com/your-resume-pdf"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Brief Introduction & Key Highlights
                </label>
                <textarea
                  name="note"
                  rows={3}
                  placeholder="Briefly state your CGPA, LeetCode / project highlights, and why you are a fit..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900 resize-y"
                />
              </div>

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
                    <span>Post Request</span>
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
