"use client";

import React, { useState } from "react";
import { Plus, X, Building2, Briefcase, MapPin, DollarSign, Calendar, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { createReferral } from "@/app/actions/referrals";

interface PostReferralModalProps {
  onSuccess: () => void;
}

export function PostReferralModal({ onSuccess }: PostReferralModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await createReferral(formData);
    setLoading(false);

    if (!res.success) {
      setError(res.error || "Failed to post referral.");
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
        <span>Post Referral Opportunity</span>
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
                <Building2 className="w-5 h-5 text-[#991b1b]" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-stone-900 font-serif">
                  Post Job / Internship Referral
                </h3>
                <p className="text-xs text-stone-500 font-medium">
                  Help junior Vishnuites get referred at your company
                </p>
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
                <span>Referral posted successfully! Refreshing...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Row 1: Company & Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Company Name *
                  </label>
                  <input
                    name="company_name"
                    type="text"
                    placeholder="e.g. Google, TCS, Deloitte, Microsoft"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Role Title *
                  </label>
                  <input
                    name="role"
                    type="text"
                    placeholder="e.g. Software Engineer SDE-1"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                    required
                  />
                </div>
              </div>

              {/* Row 2: Job Type, Package & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Job Type
                  </label>
                  <select
                    name="job_type"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                  >
                    <option value="Full Time">Full Time</option>
                    <option value="Internship">Internship</option>
                    <option value="Internship + PPO">Internship + PPO</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Package (CTC)
                  </label>
                  <input
                    name="package"
                    type="text"
                    placeholder="e.g. 18 LPA or ₹50k/mo"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Location
                  </label>
                  <input
                    name="location"
                    type="text"
                    placeholder="e.g. Bangalore / Remote"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                  />
                </div>
              </div>

              {/* Row 3: Eligibility & Vacancies & Deadline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Branch / Eligibility
                  </label>
                  <input
                    name="eligibility"
                    type="text"
                    placeholder="e.g. CSE / IT / ECE (CGPA > 7.5)"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Vacancies
                  </label>
                  <input
                    name="vacancies"
                    type="number"
                    min="1"
                    defaultValue="2"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Application Deadline
                  </label>
                  <input
                    name="deadline"
                    type="date"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                  />
                </div>
              </div>

              {/* Application Link */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Official Job Link / Portal URL
                </label>
                <input
                  name="application_link"
                  type="url"
                  placeholder="https://careers.google.com/jobs/results/..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-medium text-stone-900"
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Job Scope & Requirements
                </label>
                <textarea
                  name="description"
                  rows={3}
                  placeholder="Mention tech stack required (React, Node, Python, SQL) and referral criteria..."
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
                    <span>Post Referral</span>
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
