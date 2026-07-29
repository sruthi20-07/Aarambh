"use client";

import React from "react";
import { BookOpen, Layers, Check } from "lucide-react";
import { NoteSubject } from "@/app/actions/notes";

interface SubjectFilterProps {
  subjects: NoteSubject[];
  selectedSubjectId: string;
  onSelectSubject: (subjectId: string) => void;
}

export function SubjectFilter({
  subjects,
  selectedSubjectId,
  onSelectSubject,
}: SubjectFilterProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-extrabold uppercase tracking-wider text-stone-600 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-[#991b1b]" />
          Filter by Subject
        </label>
        <span className="text-xs font-semibold text-stone-500">
          {subjects.length} Subjects Available
        </span>
      </div>

      {/* Pill Selector Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          type="button"
          onClick={() => onSelectSubject("all")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
            selectedSubjectId === "all" || !selectedSubjectId
              ? "bg-[#991b1b] text-white shadow-md"
              : "bg-white text-stone-700 hover:bg-stone-100 border border-stone-200"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>All Branch Subjects</span>
        </button>

        {subjects.map((sub) => {
          const isSelected = selectedSubjectId === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => onSelectSubject(sub.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                isSelected
                  ? "bg-[#991b1b] text-white shadow-md"
                  : "bg-white text-stone-700 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              <span>{sub.code || sub.name}</span>
              {sub.name && <span className="text-stone-400 font-normal hidden sm:inline">• {sub.name}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
