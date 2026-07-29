"use server";

import { createClient } from "@/lib/supabase/server";

export interface NoteSubject {
  id: string;
  name: string;
  code?: string;
  semester?: number;
}

export interface NoteResource {
  id: string;
  title: string;
  type: "pdf" | "video" | "link" | "pyq";
  file_url: string;
  created_at: string;
  subject?: NoteSubject;
  uploader_name?: string;
}

export interface NotesData {
  user: any;
  profile: any;
  subjects: NoteSubject[];
  resources: NoteResource[];
  selectedSubjectId?: string;
  error?: string;
}

export async function getNotesData(selectedSubjectId?: string): Promise<NotesData> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return {
        user: null,
        profile: null,
        subjects: [],
        resources: [],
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
    let subjects: NoteSubject[] = [];
    if (branchId) {
      const { data: subRows, error: subErr } = await supabase
        .from("subjects")
        .select("id, name, semester")
        .eq("branch_id", branchId)
        .order("name", { ascending: true });

      if (subErr) {
        console.error("[getNotesData] Error querying subjects by branch_id:", JSON.stringify(subErr, null, 2));
      } else if (subRows && subRows.length > 0) {
        subjects = subRows.map((s) => ({ ...s, code: s.name.slice(0, 4).toUpperCase() }));
      }
    }

    // Fallback: If student has no branch_id or no subjects matched branch_id, query ALL subjects
    if (subjects.length === 0) {
      const { data: allSubRows, error: allSubErr } = await supabase
        .from("subjects")
        .select("id, name, semester")
        .order("name", { ascending: true });

      if (allSubErr) {
        console.error("[getNotesData] Error querying all subjects:", JSON.stringify(allSubErr, null, 2));
      } else if (allSubRows && allSubRows.length > 0) {
        subjects = allSubRows.map((s) => ({ ...s, code: s.name.slice(0, 4).toUpperCase() }));
      }
    }

    // 3. Fetch Resources from resources table
    let query = supabase
      .from("resources")
      .select("*, subjects(id, name)")
      .order("created_at", { ascending: false });

    if (selectedSubjectId && selectedSubjectId !== "all") {
      query = query.eq("subject_id", selectedSubjectId);
    }

    let { data: resRows, error: resErr } = await query;

    if (resErr) {
      console.error("[getNotesData] Error querying resources:", JSON.stringify(resErr, null, 2));
    }

    // Create a subject lookup map
    const subjectMap: Record<string, NoteSubject> = {};
    subjects.forEach((s) => {
      subjectMap[s.id] = s;
    });

    let resources: NoteResource[] = [];
    if (resRows) {
      resources = resRows.map((row: any) => {
        const matchedSubject = subjectMap[row.subject_id] || {
          id: row.subject_id,
          name: row.subjects?.name || "General Subject",
          code: row.subjects?.name ? row.subjects.name.slice(0, 4).toUpperCase() : "SUBJ",
        };

        return {
          id: row.id,
          title: row.title || "Study Material",
          type: (row.type || "pdf").toLowerCase() as any,
          file_url: row.file_url || "#",
          created_at: row.created_at,
          subject: matchedSubject,
          uploader_name: row.profiles?.full_name || "SVECW Student",
        };
      });
    }

    return {
      user,
      profile,
      subjects,
      resources,
      selectedSubjectId,
    };
  } catch (err: any) {
    console.error("[getNotesData] Unhandled error:", err);
    return {
      user: null,
      profile: null,
      subjects: [],
      resources: [],
      error: err.message || "Failed to load notes data",
    };
  }
}

export async function uploadResource(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return { success: false, error: "Must be logged in to upload resources." };
    }

    const title = formData.get("title") as string;
    const type = (formData.get("type") as string) || "pdf";
    const subject_id = formData.get("subject_id") as string;
    const link_url = formData.get("link_url") as string;
    const file = formData.get("file") as File;

    if (!title || !subject_id) {
      return { success: false, error: "Title and Subject are required fields." };
    }

    let file_url = link_url?.trim() || "";

    if (file && file.size > 0) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;

      const { data: storageData, error: storageErr } = await supabase.storage
        .from("notes-resources")
        .upload(fileName, file, { cacheControl: "3600", upsert: true });

      if (storageErr) {
        console.error("[uploadResource] Storage Upload Error:", JSON.stringify(storageErr, null, 2));
      } else if (storageData) {
        const { data: pubData } = supabase.storage
          .from("notes-resources")
          .getPublicUrl(fileName);
        file_url = pubData.publicUrl;
      }
    }

    if (!file_url) {
      return { success: false, error: "Please attach a file or provide a valid link URL." };
    }

    const { error: insertErr } = await supabase.from("resources").insert({
      title,
      type: type.toUpperCase(),
      subject_id,
      file_url,
      user_id: user.id,
    });

    if (insertErr) {
      console.error("[uploadResource] Database Insert Error:", JSON.stringify(insertErr, null, 2));
      return { success: false, error: insertErr.message };
    }

    return { success: true };
  } catch (err: any) {
    console.error("[uploadResource] Unhandled Exception:", err);
    return { success: false, error: err.message || "Failed to upload resource." };
  }
}
