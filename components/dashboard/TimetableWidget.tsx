"use client";

import React from "react";
import { Clock, MapPin, User, Calendar, CheckCircle2, Coffee } from "lucide-react";
import { TimetableEntry } from "@/app/actions/dashboard";

interface TimetableWidgetProps {
  classes: TimetableEntry[];
}

export function TimetableWidget({ classes }: TimetableWidgetProps) {
  const todayDayName = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-xl shadow-stone-200/50 space-y-5 h-full flex flex-col justify-between">
      <div className="space-y-4">
        {/* Widget Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-[#991b1b] flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-stone-900 font-serif tracking-tight">
                Today's Schedule
              </h2>
              <p className="text-xs text-stone-500 font-medium">
                {todayDayName} Classes & Labs
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
            {classes.length} {classes.length === 1 ? "Class" : "Classes"} Today
          </span>
        </div>

        {/* Classes List / Timeline */}
        {classes.length > 0 ? (
          <div className="space-y-3">
            {classes.map((cls, idx) => (
              <div
                key={cls.id || idx}
                className="p-4 rounded-2xl bg-[#faf6ef] border border-stone-200/80 hover:border-amber-300 transition-all space-y-2 group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold tracking-wider text-[#991b1b] uppercase px-2 py-0.5 rounded bg-rose-50 border border-rose-100 font-mono inline-block">
                      {cls.subject_code || "SUB"}
                    </span>
                    <h3 className="text-sm font-bold text-stone-900 leading-snug">
                      {cls.subject_name}
                    </h3>
                  </div>

                  {/* Time Pill */}
                  <div className="text-xs font-semibold text-stone-700 bg-white px-2.5 py-1 rounded-xl border border-stone-200 shrink-0 font-mono shadow-xs">
                    {cls.start_time} - {cls.end_time}
                  </div>
                </div>

                {/* Details Footer */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 pt-1 border-t border-stone-200/60 font-medium">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-stone-400" />
                    <span>{cls.room_number || "Room TBD"}</span>
                  </div>
                  {cls.faculty_name && (
                    <div className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-stone-400" />
                      <span>{cls.faculty_name}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Designed Empty State */
          <div className="py-10 px-4 text-center rounded-2xl bg-[#faf6ef] border border-dashed border-stone-300/80 space-y-3 my-auto">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#991b1b] mx-auto flex items-center justify-center shadow-xs">
              <Coffee className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-xs mx-auto">
              <p className="font-bold text-stone-900 text-sm">No Classes Scheduled Today</p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Enjoy your study time or relax at the SVECW campus! Check back tomorrow for your updated timetable.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="pt-2 text-[11px] text-stone-400 font-medium text-center border-t border-stone-100">
        Updated live from SVECW Academic Registrar
      </div>
    </div>
  );
}
