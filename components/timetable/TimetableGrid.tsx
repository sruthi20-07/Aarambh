"use client";

import React, { useState } from "react";
import { Clock, MapPin, User, Coffee, Calendar, ChevronRight } from "lucide-react";
import { TimetableClass } from "@/app/actions/timetable";

interface TimetableGridProps {
  weeklyGrid: Record<string, TimetableClass[]>;
}

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function TimetableGrid({ weeklyGrid }: TimetableGridProps) {
  // Default active day for mobile tab view to today's weekday, fallback to Monday
  const todayDayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const initialDay = DAYS_OF_WEEK.includes(todayDayName) ? todayDayName : "Monday";
  const [activeDay, setActiveDay] = useState<string>(initialDay);

  const activeClasses = weeklyGrid[activeDay] || [];

  return (
    <div className="space-y-6">
      {/* Mobile & Tablet Day Selection Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none sm:hidden border-b border-stone-200">
        {DAYS_OF_WEEK.map((day) => {
          const isSelected = activeDay === day;
          const classCount = weeklyGrid[day]?.length || 0;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setActiveDay(day)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSelected
                  ? "bg-[#991b1b] text-white shadow-md"
                  : "bg-white text-stone-700 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              <span>{day.slice(0, 3)}</span>
              {classCount > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    isSelected ? "bg-white/20 text-white" : "bg-stone-100 text-stone-600"
                  }`}
                >
                  {classCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Mobile Single Day View */}
      <div className="sm:hidden space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-base font-extrabold text-stone-900 font-serif">{activeDay}'s Schedule</h3>
          <span className="text-xs text-stone-500 font-medium">
            {activeClasses.length} {activeClasses.length === 1 ? "Class" : "Classes"}
          </span>
        </div>

        {activeClasses.length > 0 ? (
          <div className="space-y-3">
            {activeClasses.map((cls, idx) => (
              <div
                key={cls.id || idx}
                className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-extrabold text-[#991b1b] bg-rose-50 border border-rose-200 px-2 py-0.5 rounded uppercase font-mono">
                      {cls.subject?.code || "SUB"}
                    </span>
                    <h4 className="text-sm font-bold text-stone-900 mt-1">{cls.subject?.name}</h4>
                  </div>
                  <span className="text-xs font-semibold text-stone-700 bg-stone-100 px-2.5 py-1 rounded-xl border border-stone-200 font-mono">
                    {cls.start_time} - {cls.end_time}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 pt-2 border-t border-stone-100">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-stone-400" /> {cls.room_number || "Room TBD"}
                  </span>
                  {cls.faculty_name && (
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-stone-400" /> {cls.faculty_name}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-stone-300 space-y-2">
            <Coffee className="w-6 h-6 text-stone-400 mx-auto" />
            <p className="text-xs font-bold text-stone-700">No classes scheduled on {activeDay}</p>
          </div>
        )}
      </div>

      {/* Desktop Weekly Matrix View */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-start">
        {DAYS_OF_WEEK.map((day) => {
          const dayClasses = weeklyGrid[day] || [];
          const isToday = todayDayName.toLowerCase() === day.toLowerCase();

          return (
            <div
              key={day}
              className={`rounded-3xl p-4 border transition-all ${
                isToday
                  ? "bg-white border-[#991b1b] ring-2 ring-[#991b1b]/15 shadow-xl"
                  : "bg-white/80 border-stone-200/80 shadow-md"
              }`}
            >
              {/* Day Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-100">
                <div>
                  <h3 className="font-extrabold text-sm text-stone-900 font-serif">{day}</h3>
                  <span className="text-[10px] text-stone-500 font-medium">
                    {dayClasses.length} {dayClasses.length === 1 ? "Class" : "Classes"}
                  </span>
                </div>
                {isToday && (
                  <span className="text-[10px] font-extrabold text-amber-900 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Today
                  </span>
                )}
              </div>

              {/* Class Cards Stack */}
              {dayClasses.length > 0 ? (
                <div className="space-y-3">
                  {dayClasses.map((cls, idx) => (
                    <div
                      key={cls.id || idx}
                      className="p-3 rounded-2xl bg-[#faf6ef] border border-stone-200/80 hover:border-rose-300 transition-all space-y-1.5 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-extrabold text-[#991b1b] bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded uppercase font-mono">
                          {cls.subject?.code || "SUB"}
                        </span>
                        <span className="text-[10px] font-semibold text-stone-600 font-mono">
                          {cls.start_time}
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-stone-900 leading-snug line-clamp-2">
                        {cls.subject?.name}
                      </h4>

                      <div className="space-y-0.5 pt-1 text-[11px] text-stone-500">
                        <div className="flex items-center gap-1 font-medium">
                          <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                          <span className="truncate">{cls.room_number || "Room TBD"}</span>
                        </div>
                        {cls.faculty_name && (
                          <div className="flex items-center gap-1 font-medium text-stone-400">
                            <User className="w-3 h-3 shrink-0" />
                            <span className="truncate">{cls.faculty_name}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-6 text-center rounded-2xl bg-[#faf6ef] border border-dashed border-stone-200 text-stone-400 space-y-1">
                  <Coffee className="w-5 h-5 mx-auto text-stone-300" />
                  <p className="text-[11px] font-medium text-stone-500">No Classes</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
