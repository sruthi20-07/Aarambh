"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ReferralRecord, applyReferral } from "@/app/actions/referrals";
import { Send, X, FileText, CheckCircle2, AlertCircle, Loader2, Upload } from "lucide-react";

interface ApplyReferralModalProps {
  referral: ReferralRecord;
  userResumes: any[];
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function ApplyReferralModal({
  referral,
  userResumes,
  isOpen,
  onClose,
  onSuccess,
}: ApplyReferralModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    formData.append("referral_id", referral.id);

    const res = await applyReferral(formData);
    setLoading(false);

    if (!res.success) {
      setError(res.error || "Failed to submit referral application.");
    } else {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        onSuccess();
      }, 1200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-stone-200 relative space-y-5 my-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-stone-400 hover:text-stone-600 p-1.5 rounded-xl hover:bg-stone-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#faf6ef] border border-stone-200 text-[#991b1b] flex items-center justify-center font-bold font-serif shrink-0">
            {referral.company_name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-stone-900 font-serif">
              Apply for Referral: {referral.company_name}
            </h3>
            <p className="text-xs text-stone-500 font-medium">Role: {referral.role}</p>
          </div>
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
            <span>Application submitted to referrer! Refreshing...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {/* Select ATS Resume */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Select Your ATS Resume *
            </label>

            {userResumes.length > 0 ? (
              <select
                name="resume_id"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                required
              >
                {userResumes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.file_name || r.title} (v{r.version || 1})
                  </option>
                ))}
              </select>
            ) : (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-2">
                <p className="font-semibold">No primary resume uploaded in Resume Hub.</p>
                <Link
                  href="/placements/resume-hub"
                  className="inline-flex items-center gap-1 font-bold text-[#991b1b] hover:underline"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload ATS Resume First</span>
                </Link>
              </div>
            )}
          </div>

          {/* Pitch Message */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Note to Referrer (Optional Pitch)
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Introduce yourself (Year & Branch), highlight your relevant projects or skills, and explain why you're a fit for this role..."
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900 resize-y"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-3 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-semibold rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || userResumes.length === 0}
              className="flex-1 py-2.5 text-xs font-semibold rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Application</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
