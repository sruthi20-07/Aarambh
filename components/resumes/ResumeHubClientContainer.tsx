"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ResumeRecord } from "@/app/actions/resumes";
import { CurrentResumeCard } from "@/components/resumes/CurrentResumeCard";
import { ResumeUploadCard } from "@/components/resumes/ResumeUploadCard";
import { ResumeHistoryList } from "@/components/resumes/ResumeHistoryList";
import { AIExtensionCards } from "@/components/resumes/AIExtensionCards";
import { FileText, Upload } from "lucide-react";

interface ResumeHubClientContainerProps {
  initialResumes: ResumeRecord[];
  initialCurrentResume: ResumeRecord | null;
}

export function ResumeHubClientContainer({ initialResumes, initialCurrentResume }: ResumeHubClientContainerProps) {
  const router = useRouter();

  const handleRefresh = () => {
    router.refresh();
  };

  const hasResumes = initialResumes.length > 0;

  return (
    <div className="space-y-8">
      {/* 1. Primary Default Resume Card (If uploaded) */}
      {initialCurrentResume ? (
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#991b1b]" />
            <span>Active Placement Resume</span>
          </h2>
          <CurrentResumeCard resume={initialCurrentResume} onRefresh={handleRefresh} />
        </div>
      ) : (
        /* Empty State if no resume uploaded */
        <div className="p-8 sm:p-12 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-rose-50 border border-rose-200 text-[#991b1b] flex items-center justify-center mx-auto shadow-2xs">
            <FileText className="w-8 h-8" />
          </div>

          <div className="space-y-1 max-w-sm mx-auto">
            <h3 className="text-lg font-extrabold text-stone-900 font-serif">
              You Haven&apos;t Uploaded a Resume Yet
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed font-medium">
              Upload your primary PDF resume below to use across all SVECW campus recruitment drives and alumni referral requests.
            </p>
          </div>
        </div>
      )}

      {/* 2. Resume Upload Card */}
      <ResumeUploadCard onSuccess={handleRefresh} />

      {/* 3. Older Versions History */}
      {hasResumes && (
        <ResumeHistoryList
          resumes={initialResumes}
          currentResumeId={initialCurrentResume?.id}
          onRefresh={handleRefresh}
        />
      )}

      {/* 4. AI Extensions Preview */}
      <AIExtensionCards />
    </div>
  );
}
