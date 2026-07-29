"use client";

import React from "react";
import { Calendar, Clock, MapPin, Award, CheckCircle2, AlertCircle } from "lucide-react";
import { TimetableExam } from "@/app/actions/timetable";

interface ExamsSectionProps {
  exams: TimetableExam[];
}

export function ExamsSection({ exams }: ExamsSectionProps) {
  const getDaysLeft = (dateStr: string) => {
    try {
      const examDate = new Date(dateStr);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      examDate.setHours(0, 0, 0, 0);

      const diffTime = examDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) return "Today!";
      if (diffDays === 1) return "Tomorrow!";
      if (diffDays > 1) return `In ${diffDays} days`;
      return "Completed";
    } catch {
      return "Scheduled";
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xl shadow-stone-200/50 space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-rose-100 text-[#991b1b] flex items-center justify-center font-bold shadow-xs">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-stone-900 font-serif tracking-tight">
              Upcoming Exams & Assessments
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              Official SVECW Examination Cell Schedule
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-rose-900 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-200">
          {exams.length} {exams.length === 1 ? "Exam Scheduled" : "Exams Scheduled"}
        </span>
      </div>

      {/* Exams Grid */}
      {exams.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {exams.map((exam, idx) => {
            const daysLeftLabel = getDaysLeft(exam.exam_date);
            const isUrgent = daysLeftLabel.includes("Today") || daysLeftLabel.includes("Tomorrow");

            return (
              <div
                key={exam.id || idx}
                className="p-5 rounded-2xl bg-[#faf6ef] border border-stone-200/80 hover:border-rose-300 transition-all space-y-3 relative overflow-hidden group shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold tracking-wider text-rose-900 uppercase px-2.5 py-0.5 rounded bg-rose-100 border border-rose-200 font-mono">
                        {exam.subject?.code || "EXAM"}
                      </span>
                      {exam.total_marks && (
                        <span className="text-[10px] font-bold text-stone-600 bg-white px-2 py-0.5 rounded border border-stone-200">
                          {exam.total_marks} Marks
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-stone-900 leading-snug">
                      {exam.title || exam.subject?.name}
                    </h3>
                  </div>

                  <span
                    className={`text-xs font-extrabold px-3 py-1 rounded-full font-mono shrink-0 shadow-2xs ${
                      isUrgent
                        ? "bg-[#991b1b] text-white animate-pulse"
                        : "bg-amber-100 text-amber-900 border border-amber-300"
                    }`}
                  >
                    {daysLeftLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-stone-600 pt-3 border-t border-stone-200/70 font-medium">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Exam Date</span>
                    <span className="font-bold text-stone-800 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#991b1b]" />
                      {new Date(exam.exam_date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Venue / Room</span>
                    <span className="font-semibold text-stone-700 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      {exam.room_number || "Exam Hall"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-12 px-4 text-center rounded-2xl bg-[#faf6ef] border border-dashed border-stone-300 space-y-3">
          <CheckCircle2 className="w-8 h-8 text-rose-800 mx-auto" />
          <div className="space-y-1 max-w-sm mx-auto">
            <p className="font-bold text-stone-900 text-sm">No Upcoming Exams Scheduled</p>
            <p className="text-xs text-stone-500 leading-relaxed">
              No examination dates have been published for your branch yet. Keep revising your weekly subjects!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
