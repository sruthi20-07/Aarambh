"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SubjectFilter } from "@/components/notes/SubjectFilter";
import { ResourceCard } from "@/components/notes/ResourceCard";
import { UploadResourceModal } from "@/components/notes/UploadResourceModal";
import { NoteSubject, NoteResource } from "@/app/actions/notes";
import { BookOpen, FolderOpen } from "lucide-react";

interface NotesClientContainerProps {
  subjects: NoteSubject[];
  initialResources: NoteResource[];
}

export function NotesClientContainer({
  subjects,
  initialResources,
}: NotesClientContainerProps) {
  const router = useRouter();
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("all");

  const filteredResources =
    selectedSubjectId === "all" || !selectedSubjectId
      ? initialResources
      : initialResources.filter((res) => res.subject?.id === selectedSubjectId);

  const handleUploadSuccess = () => {
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {/* Filter & Upload Bar */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-stone-100">
          <div className="space-y-0.5">
            <h2 className="text-lg font-extrabold text-stone-900 font-serif">
              Academic Resources Repository
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              Lecture Notes, Recorded Videos, External Links & PYQ Papers
            </p>
          </div>

          <UploadResourceModal subjects={subjects} onUploadSuccess={handleUploadSuccess} />
        </div>

        <SubjectFilter
          subjects={subjects}
          selectedSubjectId={selectedSubjectId}
          onSelectSubject={(id) => setSelectedSubjectId(id)}
        />
      </div>

      {/* Resource Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-stone-900 font-serif">
            {selectedSubjectId === "all"
              ? "All Published Materials"
              : subjects.find((s) => s.id === selectedSubjectId)?.name || "Subject Materials"}
          </h3>
          <span className="text-xs font-bold text-stone-500">
            {filteredResources.length} {filteredResources.length === 1 ? "Resource" : "Resources"}
          </span>
        </div>

        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredResources.map((res) => (
              <ResourceCard key={res.id} resource={res} />
            ))}
          </div>
        ) : (
          <div className="py-12 px-4 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-3">
            <FolderOpen className="w-8 h-8 text-stone-400 mx-auto" />
            <div className="space-y-1 max-w-xs mx-auto">
              <p className="font-bold text-stone-900 text-sm">No Resources Found for this Subject</p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Be the first to upload lecture notes, PYQs, or helpful study links for your batch!
              </p>
            </div>
            <UploadResourceModal subjects={subjects} onUploadSuccess={handleUploadSuccess} />
          </div>
        )}
      </div>
    </div>
  );
}
