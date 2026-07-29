"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { DoubtSubjectFilter } from "@/components/doubts/DoubtSubjectFilter";
import { DoubtCard } from "@/components/doubts/DoubtCard";
import { AskDoubtModal } from "@/components/doubts/AskDoubtModal";
import { DoubtSubject, DoubtItem } from "@/app/actions/doubts";
import { MessageSquare, HelpCircle } from "lucide-react";

interface DoubtsClientContainerProps {
  subjects: DoubtSubject[];
  initialDoubts: DoubtItem[];
}

export function DoubtsClientContainer({
  subjects,
  initialDoubts,
}: DoubtsClientContainerProps) {
  const router = useRouter();
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("all");

  const filteredDoubts =
    selectedSubjectId === "all" || !selectedSubjectId
      ? initialDoubts
      : initialDoubts.filter((d) => d.subject_id === selectedSubjectId);

  const handleRefresh = () => {
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {/* Filter & Action Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-stone-100">
          <div className="space-y-0.5">
            <h2 className="text-lg font-extrabold text-stone-900 font-serif">
              Department Questions & Mentorship
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              Ask technical doubts anonymously or guide fellow Vishnuites
            </p>
          </div>

          <AskDoubtModal subjects={subjects} onSuccess={handleRefresh} />
        </div>

        <DoubtSubjectFilter
          subjects={subjects}
          selectedSubjectId={selectedSubjectId}
          onSelectSubject={(id) => setSelectedSubjectId(id)}
        />
      </div>

      {/* Doubts Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-stone-900 font-serif">
            {selectedSubjectId === "all"
              ? "All Department Doubts"
              : subjects.find((s) => s.id === selectedSubjectId)?.name || "Subject Questions"}
          </h3>
          <span className="text-xs font-bold text-stone-500">
            {filteredDoubts.length} {filteredDoubts.length === 1 ? "Question" : "Questions"}
          </span>
        </div>

        {filteredDoubts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDoubts.map((doubt) => (
              <DoubtCard key={doubt.id} doubt={doubt} />
            ))}
          </div>
        ) : (
          <div className="py-12 px-4 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-3">
            <HelpCircle className="w-8 h-8 text-stone-400 mx-auto" />
            <div className="space-y-1 max-w-xs mx-auto">
              <p className="font-bold text-stone-900 text-sm">No Questions Found for this Subject</p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Be the first to post a doubt or start a discussion for your batch!
              </p>
            </div>
            <AskDoubtModal subjects={subjects} onSuccess={handleRefresh} />
          </div>
        )}
      </div>
    </div>
  );
}
