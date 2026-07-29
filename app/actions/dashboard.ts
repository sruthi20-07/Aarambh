"use server";

import { createClient } from "@/lib/supabase/server";

export interface DashboardProfile {
  id: string;
  full_name: string;
  roll_number?: string;
  branch_id?: string;
  year?: number;
  role?: string;
  avatar_url?: string;
  branch_name?: string;
  branch_code?: string;
}

export type StudentProfile = DashboardProfile;

export interface TimetableEntry {
  id: string;
  subject_id: string;
  subject_name: string;
  subject_code: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  room_number: string;
  faculty_name?: string;
}

export interface ExamEntry {
  id: string;
  subject_id: string;
  subject_name: string;
  subject_code: string;
  title: string;
  exam_date: string;
  start_time: string;
  end_time: string;
  room_number: string;
  total_marks?: number;
}

export interface DoubtEntry {
  id: string;
  title: string;
  description?: string;
  subject_name: string;
  subject_code: string;
  created_at: string;
  answers_count: number;
  is_anonymous?: boolean;
}

export interface DashboardData {
  user: any;
  profile: DashboardProfile | null;
  todayClasses: TimetableEntry[];
  upcomingExams: ExamEntry[];
  recentDoubts: DoubtEntry[];
  userPoints: number;
  userRank: number;
  unreadNotificationsCount?: number;
  stats: {
    notesCount: number;
    doubtsSolvedCount: number;
    placementsAppliedCount: number;
  };
  error?: string;
}

export async function getDashboardData(): Promise<DashboardData> {
  try {
    const supabase = await createClient();
    const { data: authData, error: authErr } = await supabase.auth.getUser();

    if (authErr || !authData?.user) {
      return {
        user: null,
        profile: null,
        todayClasses: [],
        upcomingExams: [],
        recentDoubts: [],
        userPoints: 0,
        userRank: 0,
        unreadNotificationsCount: 0,
        stats: { notesCount: 0, doubtsSolvedCount: 0, placementsAppliedCount: 0 },
        error: "Not authenticated",
      };
    }

    const user = authData.user;

    // 1. Fetch Profile
    const { data: profileRow } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user.id)
      .maybeSingle();

    const profile: DashboardProfile | null = profileRow
      ? {
          id: profileRow.id,
          full_name: profileRow.full_name || "Vishnuite Student",
          roll_number: profileRow.roll_number || "",
          branch_id: profileRow.branch_id,
          year: profileRow.year || 1,
          role: profileRow.role || "student",
          avatar_url: profileRow.avatar_url,
          branch_name: profileRow.branches?.name || "Engineering",
          branch_code: profileRow.branches?.code || "DEPT",
        }
      : null;

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const todayDayName = days[new Date().getDay()];
    const todayStr = new Date().toISOString().split("T")[0];
    const in14DaysStr = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

    // Parallelize all child data queries
    const [
      { data: ttRows },
      { data: examRows },
      { data: doubtRows },
      { count: notesCount },
      { count: doubtsSolvedCount },
      { count: refAppCount },
    ] = await Promise.all([
      profile?.branch_id
        ? supabase
            .from("timetable_entries")
            .select("*, subjects(id, name)")
            .eq("branch_id", profile.branch_id)
            .eq("year", profile.year)
            .ilike("day_of_week", todayDayName)
            .order("start_time", { ascending: true })
        : Promise.resolve({ data: [] }),

      profile?.branch_id
        ? supabase
            .from("exams")
            .select("*, subjects(id, name)")
            .eq("branch_id", profile.branch_id)
            .eq("year", profile.year)
            .gte("exam_date", todayStr)
            .lte("exam_date", in14DaysStr)
            .order("exam_date", { ascending: true })
        : Promise.resolve({ data: [] }),

      supabase
        .from("doubts")
        .select("*, subjects(id, name), doubt_answers(id)")
        .order("created_at", { ascending: false })
        .limit(3),

      supabase.from("resources").select("*", { count: "exact", head: true }),
      supabase.from("doubt_answers").select("*", { count: "exact", head: true }),
      supabase.from("referral_applications").select("*", { count: "exact", head: true }).eq("profile_id", user.id),
    ]);

    const todayClasses: TimetableEntry[] = (ttRows || []).map((row: any) => ({
      id: row.id,
      subject_id: row.subject_id,
      subject_name: row.subjects?.name || row.subject_name || "Class",
      subject_code: row.subjects?.name ? row.subjects.name.slice(0, 4).toUpperCase() : "SUBJ",
      day_of_week: row.day_of_week,
      start_time: row.start_time,
      end_time: row.end_time,
      room_number: row.room_number || "Room TBD",
      faculty_name: row.faculty_name || "Faculty TBD",
    }));

    const upcomingExams: ExamEntry[] = (examRows || []).map((row: any) => ({
      id: row.id,
      subject_id: row.subject_id,
      subject_name: row.subjects?.name || row.subject_name || "Subject Exam",
      subject_code: row.subjects?.name ? row.subjects.name.slice(0, 4).toUpperCase() : "EXAM",
      title: row.title || `${row.subjects?.name || "Subject"} Exam`,
      exam_date: row.exam_date,
      start_time: row.start_time,
      end_time: row.end_time,
      room_number: row.room_number || "Exam Hall",
      total_marks: row.total_marks,
    }));

    const recentDoubts: DoubtEntry[] = (doubtRows || []).map((row: any) => ({
      id: row.id,
      title: row.title || "Subject Query",
      description: row.description,
      subject_name: row.subjects?.name || "General",
      subject_code: row.subjects?.name ? row.subjects.name.slice(0, 4).toUpperCase() : "DEPT",
      created_at: row.created_at,
      is_anonymous: row.is_anonymous || false,
      answers_count: Array.isArray(row.doubt_answers) ? row.doubt_answers.length : 0,
    }));

    return {
      user,
      profile,
      todayClasses,
      upcomingExams,
      recentDoubts,
      userPoints: profileRow?.points || 0,
      userRank: 1,
      unreadNotificationsCount: 0,
      stats: {
        notesCount: notesCount || 0,
        doubtsSolvedCount: doubtsSolvedCount || 0,
        placementsAppliedCount: refAppCount || 0,
      },
    };
  } catch (err: any) {
    console.error("[getDashboardData] Unhandled Error:", err);
    return {
      user: null,
      profile: null,
      todayClasses: [],
      upcomingExams: [],
      recentDoubts: [],
      userPoints: 0,
      userRank: 0,
      unreadNotificationsCount: 0,
      stats: { notesCount: 0, doubtsSolvedCount: 0, placementsAppliedCount: 0 },
      error: err.message || "Failed to load dashboard data.",
    };
  }
}
