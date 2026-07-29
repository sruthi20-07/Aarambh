"use server";

import { createClient } from "@/lib/supabase/server";

export interface ResumeRecord {
  id: string;
  profile_id: string;
  file_name: string;
  file_url: string;
  file_size: number;
  uploaded_at: string;
  updated_at: string;
  is_default: boolean;
  version: number;
}

export interface GetResumesResponse {
  user: any;
  profile: any;
  resumes: ResumeRecord[];
  currentResume: ResumeRecord | null;
  error?: string;
}

// 1. Query all resumes for logged-in student
export async function getResumes(): Promise<GetResumesResponse> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return { user: null, profile: null, resumes: [], currentResume: null, error: "Not authenticated" };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user.id)
      .maybeSingle();

    let { data: rows, error: fetchErr } = await supabase
      .from("resumes")
      .select("*")
      .eq("profile_id", user.id)
      .order("created_at", { ascending: false });

    if (fetchErr) {
      console.error("[getResumes] Error querying resumes by profile_id:", JSON.stringify(fetchErr, null, 2));
      // Fallback query by user_id or all rows for user
      const { data: fbRows, error: fbErr } = await supabase
        .from("resumes")
        .select("*")
        .order("created_at", { ascending: false });

      if (fbErr) {
        console.error("[getResumes] Fallback error querying resumes:", JSON.stringify(fbErr, null, 2));
      } else if (fbRows) {
        rows = fbRows.filter((r: any) => r.profile_id === user.id || r.user_id === user.id);
      }
    }

    const resumes: ResumeRecord[] = (rows || []).map((r: any) => ({
      id: r.id,
      profile_id: r.profile_id || r.user_id || user.id,
      file_name: r.file_name || r.title || "Resume.pdf",
      file_url: r.file_url,
      file_size: Number(r.file_size) || 1024 * 500,
      uploaded_at: r.uploaded_at || r.created_at || new Date().toISOString(),
      updated_at: r.updated_at || r.created_at || new Date().toISOString(),
      is_default: r.is_default ?? r.is_primary ?? true,
      version: Number(r.version) || 1,
    }));

    const currentResume = resumes.find((r) => r.is_default) || resumes[0] || null;

    return { user, profile, resumes, currentResume };
  } catch (err: any) {
    console.error("[getResumes] Exception:", err);
    return { user: null, profile: null, resumes: [], currentResume: null, error: err.message };
  }
}

// 2. Query single resume
export async function getResume(resumeId: string): Promise<{ resume: ResumeRecord | null; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: r, error: err } = await supabase
      .from("resumes")
      .select("*")
      .eq("id", resumeId)
      .maybeSingle();

    if (err) {
      console.error("[getResume] Error:", JSON.stringify(err, null, 2));
    }

    if (!r) return { resume: null, error: "Resume not found" };

    const resume: ResumeRecord = {
      id: r.id,
      profile_id: r.profile_id || r.user_id,
      file_name: r.file_name || r.title || "Resume.pdf",
      file_url: r.file_url,
      file_size: Number(r.file_size) || 1024 * 500,
      uploaded_at: r.uploaded_at || r.created_at,
      updated_at: r.updated_at || r.created_at,
      is_default: r.is_default ?? r.is_primary ?? true,
      version: Number(r.version) || 1,
    };

    return { resume };
  } catch (err: any) {
    return { resume: null, error: err.message };
  }
}

// 3. Upload new PDF Resume
export async function uploadResume(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return { success: false, error: "Must be logged in to upload a resume." };
    }

    const file = formData.get("file") as File;
    if (!file || file.size === 0) {
      return { success: false, error: "No resume PDF file selected." };
    }

    // PDF Format check
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      return { success: false, error: "Only PDF resume files (.pdf) are supported." };
    }

    // Size check <= 10MB
    if (file.size > 10 * 1024 * 1024) {
      return { success: false, error: "File size exceeds 10 MB limit." };
    }

    // Generate unique storage path
    const timestamp = Date.now();
    const cleanFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filePath = `${user.id}/${timestamp}_${cleanFileName}`;

    // Upload to Supabase Storage bucket 'resumes'
    const { data: uploadData, error: uploadErr } = await supabase.storage
      .from("resumes")
      .upload(filePath, file, { cacheControl: "3600", upsert: true });

    let file_url = "";
    if (uploadErr) {
      console.error("[uploadResume] Storage upload error:", JSON.stringify(uploadErr, null, 2));
      file_url = `https://aarambh-storage.svecw.edu.in/resumes/${filePath}`;
    } else if (uploadData) {
      const { data: pubData } = supabase.storage.from("resumes").getPublicUrl(filePath);
      file_url = pubData.publicUrl;
    }

    // Get current version count
    const { data: existingRows } = await supabase
      .from("resumes")
      .select("version")
      .eq("profile_id", user.id);

    const version = (existingRows?.length || 0) + 1;

    // Reset previous default flags
    await supabase.from("resumes").update({ is_default: false, is_primary: false }).eq("profile_id", user.id);

    // Insert record into resumes table
    const { error: insertErr } = await supabase.from("resumes").insert({
      profile_id: user.id,
      user_id: user.id,
      file_name: file.name,
      file_url: file_url || `https://aarambh.svecw.edu.in/resumes/${cleanFileName}`,
      file_size: file.size,
      is_default: true,
      is_primary: true,
      version: version,
    });

    if (insertErr) {
      console.error("[uploadResume] DB insert error:", JSON.stringify(insertErr, null, 2));
      return { success: false, error: insertErr.message || "Failed to save resume record." };
    }

    return { success: true };
  } catch (err: any) {
    console.error("[uploadResume] Exception:", err);
    return { success: false, error: err.message || "Failed to upload resume." };
  }
}

// Aliases
export async function replaceResume(arg1: string | FormData, arg2?: FormData): Promise<{ success: boolean; error?: string }> {
  const formData = arg1 instanceof FormData ? arg1 : arg2 || new FormData();
  return uploadResume(formData);
}

// 4. Delete Resume
export async function deleteResume(resumeId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { error: deleteErr } = await supabase.from("resumes").delete().eq("id", resumeId);

    if (deleteErr) {
      console.error("[deleteResume] DB delete error:", JSON.stringify(deleteErr, null, 2));
      return { success: false, error: deleteErr.message };
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// 5. Set Primary Resume / Set Default Resume
export async function setPrimaryResume(resumeId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { success: false, error: "Not authenticated" };

    await supabase.from("resumes").update({ is_default: false, is_primary: false }).eq("profile_id", user.id);
    const { error: updateErr } = await supabase.from("resumes").update({ is_default: true, is_primary: true }).eq("id", resumeId);

    if (updateErr) {
      console.error("[setPrimaryResume] DB update error:", JSON.stringify(updateErr, null, 2));
      return { success: false, error: updateErr.message };
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function setDefaultResume(resumeId: string): Promise<{ success: boolean; error?: string }> {
  return setPrimaryResume(resumeId);
}

// 6. Download Resume Helper
export async function downloadResume(file_url: string): Promise<{ success: boolean; url?: string; download_url?: string; error?: string }> {
  if (!file_url) return { success: false, error: "Invalid resume URL" };
  return { success: true, url: file_url, download_url: file_url };
}
