"use server";

import { createClient } from "@/lib/supabase/server";

export interface TimetableClass {
  id: string;
  day_of_week: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
  start_time: string;
  end_time: string;
  room_number: string;
  faculty_name?: string;
  subject: {
    name: string;
    code: string;
  };
}

export interface TimetableExam {
  id: string;
  title: string;
  exam_date: string;
  start_time: string;
  end_time: string;
  room_number: string;
  total_marks?: number;
  subject: {
    name: string;
    code: string;
  };
}

export interface WeeklyScheduleGrid {
  Monday: TimetableClass[];
  Tuesday: TimetableClass[];
  Wednesday: TimetableClass[];
  Thursday: TimetableClass[];
  Friday: TimetableClass[];
  Saturday: TimetableClass[];
  [key: string]: TimetableClass[];
}

export interface TimetableData {
  user: any;
  profile: any;
  weeklyGrid: WeeklyScheduleGrid;
  upcomingExams: TimetableExam[];
  error?: string;
}

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

export async function getTimetableData(): Promise<TimetableData> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return {
        user: null,
        profile: null,
        weeklyGrid: {
          Monday: [],
          Tuesday: [],
          Wednesday: [],
          Thursday: [],
          Friday: [],
          Saturday: [],
        },
        upcomingExams: [],
        error: "Not authenticated",
      };
    }

    // 1. Fetch Profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user.id)
      .maybeSingle();

    const branchId = profile?.branch_id || user.user_metadata?.branch_id;
    const year = profile?.year || user.user_metadata?.year || 1;

    const weeklyGrid: WeeklyScheduleGrid = {
      Monday: [],
      Tuesday: [],
      Wednesday: [],
      Thursday: [],
      Friday: [],
      Saturday: [],
    };

    // 2. Query timetable_entries for student's branch and year
    if (branchId) {
      const { data: ttRows, error: ttErr } = await supabase
        .from("timetable_entries")
        .select("*, subjects(id, name)")
        .eq("branch_id", branchId)
        .eq("year", year)
        .order("start_time", { ascending: true });

      if (ttErr) {
        console.error("[getTimetableData] Error querying timetable_entries:", ttErr);
      } else if (ttRows) {
        ttRows.forEach((row: any) => {
          const dayMatch = DAYS_OF_WEEK.find(
            (d) => d.toLowerCase() === (row.day_of_week || "").trim().toLowerCase()
          );
          if (dayMatch) {
            weeklyGrid[dayMatch].push({
              id: row.id,
              day_of_week: dayMatch,
              start_time: row.start_time || "09:00 AM",
              end_time: row.end_time || "10:00 AM",
              room_number: row.room_number || "Classroom",
              faculty_name: row.faculty_name || "Faculty",
              subject: {
                name: row.subjects?.name || row.subject_name || "Subject",
                code: row.subjects?.name ? row.subjects.name.slice(0, 4).toUpperCase() : "SUBJ",
              },
            });
          }
        });
      }
    }

    // 3. Query upcoming exams from exams table
    let upcomingExams: TimetableExam[] = [];
    if (branchId) {
      const { data: examRows, error: examErr } = await supabase
        .from("exams")
        .select("*, subjects(id, name)")
        .eq("branch_id", branchId)
        .eq("year", year)
        .order("exam_date", { ascending: true });

      if (examErr) {
        console.error("[getTimetableData] Error querying exams:", examErr);
      } else if (examRows) {
        upcomingExams = examRows.map((row: any) => ({
          id: row.id,
          title: row.title || `${row.subjects?.name || "Subject"} Exam`,
          exam_date: row.exam_date,
          start_time: row.start_time,
          end_time: row.end_time,
          room_number: row.room_number || "Exam Hall",
          total_marks: row.total_marks,
          subject: {
            name: row.subjects?.name || row.subject_name || "Subject",
            code: row.subjects?.name ? row.subjects.name.slice(0, 4).toUpperCase() : "EXAM",
          },
        }));
      }
    }

    return {
      user,
      profile,
      weeklyGrid,
      upcomingExams,
    };
  } catch (err: any) {
    console.error("[getTimetableData] Unhandled error:", err);
    return {
      user: null,
      profile: null,
      weeklyGrid: {
        Monday: [],
        Tuesday: [],
        Wednesday: [],
        Thursday: [],
        Friday: [],
        Saturday: [],
      },
      upcomingExams: [],
      error: err.message || "Failed to load timetable data",
    };
  }
}
