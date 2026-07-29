"use client";

import React, { useState } from "react";
import { Edit3, X, UserPlus, Loader2, AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react";
import { updateClubDetails, ClubItem } from "@/app/actions/clubs";

interface ClubAdminEditModalProps {
  club: ClubItem;
  onSuccess: () => void;
}

export function ClubAdminEditModal({ club, onSuccess }: ClubAdminEditModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRecruiting, setIsRecruiting] = useState(club.is_recruiting);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    formData.set("is_recruiting", isRecruiting ? "true" : "false");

    const res = await updateClubDetails(club.id, formData);
    setLoading(false);

    if (!res.success) {
      setError(res.error || "Failed to update club details.");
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
      {/* Admin Edit Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-300/30 text-xs font-bold transition backdrop-blur-md"
      >
        <Edit3 className="w-4 h-4" />
        <span>Edit Club Info</span>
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
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-stone-900 font-serif">
                  Club Admin Settings
                </h3>
                <p className="text-xs text-stone-500 font-medium">
                  Update club details and toggle recruitment status
                </p>
              </div>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Success Alert */}
            {success && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Club details updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Club Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Club Name
                </label>
                <input
                  name="name"
                  type="text"
                  defaultValue={club.name}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900"
                  required
                />
              </div>

              {/* Contact Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Contact Email / Lead Contact
                </label>
                <input
                  name="contact_email"
                  type="email"
                  defaultValue={club.contact_email || ""}
                  placeholder="e.g. codingclub@svecw.edu.in"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900"
                />
              </div>

              {/* Logo Image URL */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Logo / Badge Image URL
                </label>
                <input
                  name="logo_url"
                  type="url"
                  defaultValue={club.logo_url || ""}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] outline-none font-mono text-xs text-stone-900"
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Club Description & Mission
                </label>
                <textarea
                  name="description"
                  rows={4}
                  defaultValue={club.description || ""}
                  placeholder="Describe your club activities, workshops, and achievements..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900 resize-y"
                />
              </div>

              {/* Recruitment Status Toggle */}
              <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <UserPlus className="w-5 h-5 text-emerald-800 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-stone-900 block">Is Recruiting Members</span>
                    <span className="text-[11px] text-stone-600 block">Display active recruitment badge on directory</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsRecruiting(!isRecruiting)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center ${
                    isRecruiting ? "bg-emerald-600 justify-end" : "bg-stone-300 justify-start"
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
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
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
