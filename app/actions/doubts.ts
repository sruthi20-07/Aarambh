"use server";

import { createClient } from "@/lib/supabase/server";

export interface DoubtSubject {
  id: string;
  name: string;
  code?: string;
  semester?: number;
}

export interface DoubtItem {
  id: string;
  title: string;
  description?: string;
  subject_id: string;
  user_id: string;
  is_anonymous: boolean;
  created_at: string;
  subject?: DoubtSubject;
  asker_name?: string;
  answers_count: number;
}

export interface DoubtAnswer {
  id: string;
  doubt_id: string;
  user_id: string;
  answer: string;
  is_accepted?: boolean;
  created_at: string;
  answerer_name?: string;
}

export interface DoubtsListData {
  user: any;
  profile: any;
  subjects: DoubtSubject[];
  doubts: DoubtItem[];
  selectedSubjectId?: string;
  error?: string;
}

export interface DoubtDetailData {
  user: any;
  profile: any;
  doubt: DoubtItem | null;
  answers: DoubtAnswer[];
  error?: string;
}

export async function getDoubtsData(selectedSubjectId?: string): Promise<DoubtsListData> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return {
        user: null,
        profile: null,
        subjects: [],
        doubts: [],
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

    // 2. Fetch Subjects for Student's Branch & Fallback to All Subjects
    let subjects: DoubtSubject[] = [];
    if (branchId) {
      const { data: subRows, error: subErr } = await supabase
        .from("subjects")
        .select("id, name, semester")
        .eq("branch_id", branchId)
        .order("name", { ascending: true });

      if (subErr) {
        console.error("[getDoubtsData] Error querying subjects by branch_id:", JSON.stringify(subErr, null, 2));
      } else if (subRows && subRows.length > 0) {
        subjects = subRows.map((s) => ({
          ...s,
          code: s.name.slice(0, 4).toUpperCase(),
        }));
      }
    }

    // Fallback: If student has no branch_id or no subjects matched branch_id, query ALL subjects
    if (subjects.length === 0) {
      const { data: allSubRows, error: allSubErr } = await supabase
        .from("subjects")
        .select("id, name, semester")
        .order("name", { ascending: true });

      if (allSubErr) {
        console.error("[getDoubtsData] Error querying all subjects:", JSON.stringify(allSubErr, null, 2));
      } else if (allSubRows && allSubRows.length > 0) {
        subjects = allSubRows.map((s) => ({
          ...s,
          code: s.name.slice(0, 4).toUpperCase(),
        }));
      }
    }

    // 3. Fetch Doubts ordered by created_at DESC
    let query = supabase
      .from("doubts")
      .select("*, subjects(id, name), profiles(full_name), doubt_answers(id)")
      .order("created_at", { ascending: false });

    if (selectedSubjectId && selectedSubjectId !== "all") {
      query = query.eq("subject_id", selectedSubjectId);
    }

    const { data: doubtRows, error: doubtErr } = await query;

    if (doubtErr) {
      console.error("[getDoubtsData] Error querying doubts:", JSON.stringify(doubtErr, null, 2));
    }

    const doubts: DoubtItem[] = (doubtRows || []).map((row: any) => {
      const ansCount = Array.isArray(row.doubt_answers)
        ? row.doubt_answers.length
        : Number(row.doubt_answers?.[0]?.count || 0);

      return {
        id: row.id,
        title: row.title || "Question",
        description: row.description,
        subject_id: row.subject_id,
        user_id: row.user_id,
        is_anonymous: row.is_anonymous || false,
        created_at: row.created_at,
        subject: {
          id: row.subject_id,
          name: row.subjects?.name || "General",
          code: row.subjects?.name ? row.subjects.name.slice(0, 4).toUpperCase() : "DEPT",
        },
        asker_name: row.is_anonymous ? "Anonymous Student" : row.profiles?.full_name || "Vishnuite",
        answers_count: ansCount,
      };
    });

    return {
      user,
      profile,
      subjects,
      doubts,
      selectedSubjectId,
    };
  } catch (err: any) {
    console.error("[getDoubtsData] Unhandled error:", err);
    return {
      user: null,
      profile: null,
      subjects: [],
      doubts: [],
      error: err.message || "Failed to load doubt board",
    };
  }
}

export async function getDoubtDetail(doubtId: string): Promise<DoubtDetailData> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return {
        user: null,
        profile: null,
        doubt: null,
        answers: [],
        error: "Not authenticated",
      };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user.id)
      .maybeSingle();

    // 1. Fetch Doubt Record
    const { data: row, error: doubtErr } = await supabase
      .from("doubts")
      .select("*, subjects(id, name), profiles(full_name)")
      .eq("id", doubtId)
      .maybeSingle();

    if (doubtErr || !row) {
      console.error("[getDoubtDetail] Error querying doubt:", JSON.stringify(doubtErr, null, 2));
      return { user, profile, doubt: null, answers: [], error: "Doubt question not found." };
    }

    const doubt: DoubtItem = {
      id: row.id,
      title: row.title || "Question",
      description: row.description,
      subject_id: row.subject_id,
      user_id: row.user_id,
      is_anonymous: row.is_anonymous || false,
      created_at: row.created_at,
      subject: {
        id: row.subject_id,
        name: row.subjects?.name || "General",
        code: row.subjects?.name ? row.subjects.name.slice(0, 4).toUpperCase() : "DEPT",
      },
      asker_name: row.is_anonymous ? "Anonymous Student" : row.profiles?.full_name || "Vishnuite",
      answers_count: 0,
    };

    // 2. Fetch Doubt Answers
    const { data: ansRows, error: ansErr } = await supabase
      .from("doubt_answers")
      .select("*, profiles(full_name)")
      .eq("doubt_id", doubtId)
      .order("created_at", { ascending: true });

    let answers: DoubtAnswer[] = [];
    if (ansErr) {
      console.error("[getDoubtDetail] Error querying answers:", JSON.stringify(ansErr, null, 2));
    } else if (ansRows) {
      answers = ansRows.map((r: any) => ({
        id: r.id,
        doubt_id: r.doubt_id,
        user_id: r.user_id,
        answer: r.answer,
        is_accepted: r.is_accepted || false,
        created_at: r.created_at,
        answerer_name: r.profiles?.full_name || "Peer Student",
      }));
    }

    doubt.answers_count = answers.length;

    return {
      user,
      profile,
      doubt,
      answers,
    };
  } catch (err: any) {
    console.error("[getDoubtDetail] Unhandled error:", err);
    return {
      user: null,
      profile: null,
      doubt: null,
      answers: [],
      error: err.message || "Failed to load doubt details",
    };
  }
}

export async function createDoubt(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return { success: false, error: "Must be logged in to post a doubt." };
    }

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const subject_id = formData.get("subject_id") as string;
    const is_anonymous = formData.get("is_anonymous") === "true";

    if (!title || !subject_id) {
      return { success: false, error: "Question title and subject are required." };
    }

    const { error: insertErr } = await supabase.from("doubts").insert({
      title,
      description: description || "",
      subject_id,
      user_id: user.id,
      is_anonymous,
    });

    if (insertErr) {
      console.error("[createDoubt] Error inserting doubt:", JSON.stringify(insertErr, null, 2));
      return { success: false, error: insertErr.message };
    }

    return { success: true };
  } catch (err: any) {
    console.error("[createDoubt] Unhandled error:", err);
    return { success: false, error: err.message || "Failed to post question." };
  }
}

export async function postAnswer(doubtId: string, answerText: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return { success: false, error: "Must be logged in to post an answer." };
    }

    if (!doubtId || !answerText || !answerText.trim()) {
      return { success: false, error: "Answer content cannot be empty." };
    }

    const { error: insertErr } = await supabase.from("doubt_answers").insert({
      doubt_id: doubtId,
      user_id: user.id,
      answer: answerText.trim(),
    });

    if (insertErr) {
      console.error("[postAnswer] Error inserting answer:", JSON.stringify(insertErr, null, 2));
      return { success: false, error: insertErr.message };
    }

    // Award +10 points to student profile for posting an answer
    try {
      const { data: currentProfile } = await supabase.from("profiles").select("points").eq("id", user.id).maybeSingle();
      const newPoints = (currentProfile?.points || 0) + 10;
      await supabase.from("profiles").update({ points: newPoints }).eq("id", user.id);
    } catch (ptsErr) {
      console.error("[postAnswer] Points update error:", JSON.stringify(ptsErr, null, 2));
    }

    return { success: true };
  } catch (err: any) {
    console.error("[postAnswer] Unhandled error:", err);
    return { success: false, error: err.message || "Failed to post answer." };
  }
}
