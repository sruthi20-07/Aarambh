"use client";

import React from "react";
import { Calendar, AlertCircle, Award, CheckCircle2, Clock } from "lucide-react";
import { ExamEntry } from "@/app/actions/dashboard";

interface UpcomingExamsWidgetProps {
  exams: ExamEntry[];
}

export function UpcomingExamsWidget({ exams }: UpcomingExamsWidgetProps) {
  const getDaysLeft = (dateStr: string) => {
    const examDate = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    examDate.setHours(0, 0, 0, 0);

    const diffTime = examDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today!";
    if (diffDays === 1) return "Tomorrow!";
    if (diffDays > 1) return `In ${diffDays} days`;
    return "Past";
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-xl shadow-stone-200/50 space-y-5 h-full flex flex-col justify-between">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-100 text-[#991b1b] flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-stone-900 font-serif tracking-tight">
                Upcoming Exams
              </h2>
              <p className="text-xs text-stone-500 font-medium">
                Next 14 Days Assessment Schedule
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-rose-900 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
            {exams.length} {exams.length === 1 ? "Exam" : "Exams"}
          </span>
        </div>

        {/* Exams List */}
        {exams.length > 0 ? (
          <div className="space-y-3">
            {exams.map((exam, idx) => {
              const daysLeftLabel = getDaysLeft(exam.exam_date);
              const isUrgent = daysLeftLabel.includes("Today") || daysLeftLabel.includes("Tomorrow");

              return (
                <div
                  key={exam.id || idx}
                  className="p-4 rounded-2xl bg-[#faf6ef] border border-stone-200/80 hover:border-rose-300 transition-all space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold tracking-wider text-rose-900 uppercase px-2 py-0.5 rounded bg-rose-100 border border-rose-200 font-mono">
                          {exam.subject_code || "EXAM"}
                        </span>
                        {exam.total_marks && (
                          <span className="text-[10px] font-bold text-stone-600 bg-white px-2 py-0.5 rounded border border-stone-200">
                            {exam.total_marks} Marks
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-stone-900 leading-snug">
                        {exam.title || exam.subject_name}
                      </h3>
                    </div>

                    {/* Countdown Badge */}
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

                  {/* Exam Date & Room Info */}
                  <div className="flex flex-wrap items-center justify-between text-xs text-stone-600 pt-2 border-t border-stone-200/60 font-medium gap-2">
                    <div className="flex items-center gap-1.5 text-stone-800 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-[#991b1b]" />
                      <span>{new Date(exam.exam_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                    </div>

                    {exam.start_time && (
                      <div className="flex items-center gap-1 text-stone-500 font-mono">
                        <Clock className="w-3.5 h-3.5 text-stone-400" />
                        <span>{exam.start_time}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="py-10 px-4 text-center rounded-2xl bg-[#faf6ef] border border-dashed border-stone-300/80 space-y-3 my-auto">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-[#991b1b] mx-auto flex items-center justify-center shadow-xs">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-xs mx-auto">
              <p className="font-bold text-stone-900 text-sm">No Exams Scheduled in Next 14 Days</p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Great job staying ahead! Use this time to consolidate your class notes and explore peer doubts.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="pt-2 text-[11px] text-stone-400 font-medium text-center border-t border-stone-100">
        Verified against SVECW Examination Cell Schedule
      </div>
    </div>
  );
}
