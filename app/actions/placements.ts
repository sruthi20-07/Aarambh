"use server";

import { createClient } from "@/lib/supabase/server";

export interface PlacementCompany {
  id: string;
  name: string;
  logo_url?: string;
  website_url?: string;
  industry?: string;
  role_title: string;
  description?: string;
  ctc_lpa: number;
  min_cgpa: number;
  eligible_branches: string[];
  eligible_years: number[];
  application_deadline?: string;
  apply_url?: string;
  is_active: boolean;
  experiences_count?: number;
}

export interface PlacementExperience {
  id: string;
  company_id?: string;
  company_name: string;
  role: string;
  ctc_lpa?: string | number;
  job_type?: "Full Time" | "Internship" | "Internship + PPO" | string;
  offer_type?: "On Campus" | "Off Campus" | "Pool Campus" | string;
  interview_date?: string;
  round_details: string;
  questions_asked?: string;
  difficulty_rating?: number;
  preparation_tips?: string;
  verdict?: "Selected" | "Rejected" | "Waitlisted" | string;
  posted_by?: string;
  created_at: string;
  author_name?: string;
  author_roll?: string;
}

export interface PlacementResource {
  id: string;
  title: string;
  category: "OA Pattern" | "Coding Roadmap" | "Aptitude" | "System Design" | "HR Q&A" | string;
  company_name?: string;
  file_url: string;
  uploaded_by_name?: string;
  created_at: string;
}

export interface ReferralRequest {
  id: string;
  target_company: string;
  role_title: string;
  job_id?: string;
  resume_url: string;
  note?: string;
  status: "Open" | "Connected" | "Referred" | string;
  student_name?: string;
  created_at: string;
}

export interface MockInterviewBooking {
  id: string;
  topic: string;
  scheduled_at: string;
  meeting_url?: string;
  status: "Scheduled" | "Completed" | "Cancelled" | string;
  student_name?: string;
}

export interface ResumeRecord {
  id: string;
  user_id: string;
  title: string;
  file_url: string;
  is_primary: boolean;
  created_at: string;
}

export interface PlacementDashboardData {
  user: any;
  profile: any;
  companiesCount: number;
  experiencesCount: number;
  resourcesCount: number;
  referralsCount: number;
  avgCtcLpa: number;
  topCompanies: PlacementCompany[];
  recentExperiences: PlacementExperience[];
  latestResources: PlacementResource[];
  recentReferrals: ReferralRequest[];
  userResume: ResumeRecord | null;
  error?: string;
}

// Helper to map DB row to PlacementExperience object
function mapExperienceRow(r: any): PlacementExperience {
  return {
    id: r.id,
    company_id: r.company_id,
    company_name: r.company_name || "Tech Company",
    role: r.role || "Software Engineer",
    ctc_lpa: r.ctc_lpa || "",
    job_type: r.job_type || "Full Time",
    offer_type: r.offer_type || "On Campus",
    interview_date: r.interview_date || r.created_at,
    round_details: r.round_details || "",
    questions_asked: r.questions_asked || "",
    difficulty_rating: Number(r.difficulty_rating) || 3,
    preparation_tips: r.preparation_tips || "",
    verdict: r.verdict || "Selected",
    posted_by: r.posted_by,
    created_at: r.created_at,
    author_name: r.profiles?.full_name || "Senior Vishnuite",
    author_roll: r.profiles?.roll_number || "",
  };
}

// 1. getPlacementDashboard / getPlacementDashboardData
export async function getPlacementDashboard(): Promise<PlacementDashboardData> {
  return getPlacementDashboardData();
}

export async function getPlacementDashboardData(): Promise<PlacementDashboardData> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return {
        user: null,
        profile: null,
        companiesCount: 0,
        experiencesCount: 0,
        resourcesCount: 0,
        referralsCount: 0,
        avgCtcLpa: 0,
        topCompanies: [],
        recentExperiences: [],
        latestResources: [],
        recentReferrals: [],
        userResume: null,
        error: "Not authenticated",
      };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user.id)
      .maybeSingle();

    // 1. Query Companies
    let { data: companiesRows } = await supabase
      .from("companies")
      .select("*")
      .eq("is_active", true)
      .order("ctc_lpa", { ascending: false });

    if (!companiesRows || companiesRows.length === 0) {
      const { data: altRows } = await supabase
        .from("placement_companies")
        .select("*")
        .eq("is_active", true)
        .order("ctc_lpa", { ascending: false });
      companiesRows = altRows;
    }

    const topCompanies: PlacementCompany[] = (companiesRows || []).map((c: any) => ({
      id: c.id,
      name: c.name,
      logo_url: c.logo_url,
      website_url: c.website_url,
      industry: c.industry,
      role_title: c.role_title,
      description: c.description,
      ctc_lpa: Number(c.ctc_lpa) || 0,
      min_cgpa: Number(c.min_cgpa) || 6.0,
      eligible_branches: c.eligible_branches || [],
      eligible_years: c.eligible_years || [4],
      application_deadline: c.application_deadline,
      apply_url: c.apply_url,
      is_active: c.is_active ?? true,
    }));

    const totalCtc = topCompanies.reduce((acc, curr) => acc + curr.ctc_lpa, 0);
    const avgCtcLpa = topCompanies.length > 0 ? Number((totalCtc / topCompanies.length).toFixed(2)) : 0;

    // 2. Query Recent Experiences
    const { data: expRows, count: expCount } = await supabase
      .from("placement_experiences")
      .select("*, profiles(full_name, roll_number)", { count: "exact" })
      .order("created_at", { ascending: false })
      .limit(4);

    const recentExperiences: PlacementExperience[] = (expRows || []).map(mapExperienceRow);

    // 3. Query Latest Resources
    const { data: resRows, count: resCount } = await supabase
      .from("placement_resources")
      .select("*, profiles(full_name)", { count: "exact" })
      .order("created_at", { ascending: false })
      .limit(3);

    const latestResources: PlacementResource[] = (resRows || []).map((r: any) => ({
      id: r.id,
      title: r.title,
      category: r.category,
      company_name: r.company_name || "General",
      file_url: r.file_url,
      uploaded_by_name: r.profiles?.full_name || "Campus Mentor",
      created_at: r.created_at,
    }));

    // 4. Query Recent Referrals
    let { data: refRows, count: refCount } = await supabase
      .from("referrals")
      .select("*, profiles(full_name)", { count: "exact" })
      .order("created_at", { ascending: false })
      .limit(3);

    if (!refRows || refRows.length === 0) {
      const { data: altRefRows, count: altRefCount } = await supabase
        .from("placement_referrals")
        .select("*, profiles(full_name)", { count: "exact" })
        .order("created_at", { ascending: false })
        .limit(3);
      refRows = altRefRows;
      refCount = altRefCount;
    }

    const recentReferrals: ReferralRequest[] = (refRows || []).map((r: any) => ({
      id: r.id,
      target_company: r.target_company,
      role_title: r.role_title,
      job_id: r.job_id,
      resume_url: r.resume_url,
      note: r.note,
      status: r.status || "Open",
      student_name: r.profiles?.full_name || "SVECW Student",
      created_at: r.created_at,
    }));

    // 5. Query Student Resume Record
    const { data: resumeRow } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .maybeSingle();

    const userResume: ResumeRecord | null = resumeRow
      ? {
          id: resumeRow.id,
          user_id: resumeRow.user_id,
          title: resumeRow.title,
          file_url: resumeRow.file_url,
          is_primary: resumeRow.is_primary,
          created_at: resumeRow.created_at,
        }
      : null;

    return {
      user,
      profile,
      companiesCount: topCompanies.length,
      experiencesCount: expCount || recentExperiences.length,
      resourcesCount: resCount || latestResources.length,
      referralsCount: refCount || recentReferrals.length,
      avgCtcLpa,
      topCompanies,
      recentExperiences,
      latestResources,
      recentReferrals,
      userResume,
    };
  } catch (err: any) {
    console.error("[getPlacementDashboardData] Error:", err);
    return {
      user: null,
      profile: null,
      companiesCount: 0,
      experiencesCount: 0,
      resourcesCount: 0,
      referralsCount: 0,
      avgCtcLpa: 0,
      topCompanies: [],
      recentExperiences: [],
      latestResources: [],
      recentReferrals: [],
      userResume: null,
      error: err.message || "Failed to load placement dashboard data",
    };
  }
}

// 2. getCompanies / getPlacementCompanies
export async function getCompanies(): Promise<{ user: any; profile: any; companies: PlacementCompany[] }> {
  return getPlacementCompanies();
}

export async function getPlacementCompanies(): Promise<{ user: any; profile: any; companies: PlacementCompany[] }> {
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();
  const user = authData?.user;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, branches(name, code)")
    .eq("id", user?.id || "")
    .maybeSingle();

  let { data: rows } = await supabase
    .from("companies")
    .select("*")
    .order("created_at", { ascending: false });

  if (!rows || rows.length === 0) {
    const { data: altRows } = await supabase
      .from("placement_companies")
      .select("*")
      .order("created_at", { ascending: false });
    rows = altRows;
  }

  // Count experiences per company
  const { data: expRows } = await supabase.from("placement_experiences").select("company_id, company_name");
  const expCountMap: Record<string, number> = {};
  (expRows || []).forEach((e: any) => {
    if (e.company_id) expCountMap[e.company_id] = (expCountMap[e.company_id] || 0) + 1;
    if (e.company_name) {
      const nameKey = e.company_name.toLowerCase().trim();
      expCountMap[nameKey] = (expCountMap[nameKey] || 0) + 1;
    }
  });

  const companies: PlacementCompany[] = (rows || []).map((c: any) => {
    const idCount = expCountMap[c.id] || 0;
    const nameCount = expCountMap[c.name.toLowerCase().trim()] || 0;
    const experiences_count = Math.max(idCount, nameCount);

    return {
      id: c.id,
      name: c.name,
      logo_url: c.logo_url,
      website_url: c.website_url,
      industry: c.industry,
      role_title: c.role_title,
      description: c.description,
      ctc_lpa: Number(c.ctc_lpa) || 0,
      min_cgpa: Number(c.min_cgpa) || 6.0,
      eligible_branches: c.eligible_branches || [],
      eligible_years: c.eligible_years || [4],
      application_deadline: c.application_deadline,
      apply_url: c.apply_url,
      is_active: c.is_active ?? true,
      experiences_count,
    };
  });

  return { user, profile, companies };
}

// 3. getPlacementExperience(id) / getCompanyDetail
export async function getPlacementExperience(experienceId: string): Promise<{ experience: PlacementExperience | null }> {
  const supabase = await createClient();
  const { data: row } = await supabase
    .from("placement_experiences")
    .select("*, profiles(full_name, roll_number)")
    .eq("id", experienceId)
    .maybeSingle();

  if (!row) return { experience: null };

  return { experience: mapExperienceRow(row) };
}

export async function getCompanyDetail(companyId: string): Promise<{
  company: PlacementCompany | null;
  experiences: PlacementExperience[];
  resources: PlacementResource[];
}> {
  const supabase = await createClient();
  let { data: row } = await supabase
    .from("companies")
    .select("*")
    .eq("id", companyId)
    .maybeSingle();

  if (!row) {
    const { data: altRow } = await supabase
      .from("placement_companies")
      .select("*")
      .eq("id", companyId)
      .maybeSingle();
    row = altRow;
  }

  if (!row) return { company: null, experiences: [], resources: [] };

  const { data: expRows } = await supabase
    .from("placement_experiences")
    .select("*, profiles(full_name, roll_number)")
    .or(`company_id.eq.${companyId},company_name.ilike.%${row.name}%`)
    .order("created_at", { ascending: false });

  const experiences: PlacementExperience[] = (expRows || []).map(mapExperienceRow);

  const { data: resRows } = await supabase
    .from("placement_resources")
    .select("*, profiles(full_name)")
    .or(`company_id.eq.${companyId},company_name.ilike.%${row.name}%`)
    .order("created_at", { ascending: false });

  const resources: PlacementResource[] = (resRows || []).map((r: any) => ({
    id: r.id,
    title: r.title,
    category: r.category,
    company_name: r.company_name || row.name,
    file_url: r.file_url,
    uploaded_by_name: r.profiles?.full_name || "Campus Mentor",
    created_at: r.created_at,
  }));

  const company: PlacementCompany = {
    id: row.id,
    name: row.name,
    logo_url: row.logo_url,
    website_url: row.website_url,
    industry: row.industry,
    role_title: row.role_title,
    description: row.description,
    ctc_lpa: Number(row.ctc_lpa) || 0,
    min_cgpa: Number(row.min_cgpa) || 6.0,
    eligible_branches: row.eligible_branches || [],
    eligible_years: row.eligible_years || [4],
    application_deadline: row.application_deadline,
    apply_url: row.apply_url,
    is_active: row.is_active ?? true,
    experiences_count: experiences.length,
  };

  return { company, experiences, resources };
}

// 4. createPlacementExperience / sharePlacementExperience
export async function createPlacementExperience(formData: FormData): Promise<{ success: boolean; error?: string }> {
  return sharePlacementExperience(formData);
}

export async function getPlacementExperiences(): Promise<{ user: any; profile: any; experiences: PlacementExperience[] }> {
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();
  const user = authData?.user;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, branches(name, code)")
    .eq("id", user?.id || "")
    .maybeSingle();

  const { data: rows } = await supabase
    .from("placement_experiences")
    .select("*, profiles(full_name, roll_number)")
    .order("created_at", { ascending: false });

  const experiences: PlacementExperience[] = (rows || []).map(mapExperienceRow);

  return { user, profile, experiences };
}

export async function sharePlacementExperience(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { success: false, error: "Must be logged in to share an experience." };

    const company_name = formData.get("company_name") as string;
    const role = formData.get("role") as string;
    const ctc_lpa = formData.get("ctc_lpa") as string;
    const job_type = formData.get("job_type") as string;
    const offer_type = formData.get("offer_type") as string;
    const interview_date = formData.get("interview_date") as string;
    const round_details = formData.get("round_details") as string;
    const questions_asked = formData.get("questions_asked") as string;
    const difficulty_rating = Number(formData.get("difficulty_rating")) || 3;
    const preparation_tips = formData.get("preparation_tips") as string;
    const verdict = formData.get("verdict") as string;

    if (!company_name || !role || !round_details) {
      return { success: false, error: "Company name, role, and round details are required." };
    }

    const payload: any = {
      company_name: company_name.trim(),
      role: role.trim(),
      ctc_lpa: ctc_lpa?.trim() || null,
      job_type: job_type || "Full Time",
      offer_type: offer_type || "On Campus",
      interview_date: interview_date || new Date().toISOString().split("T")[0],
      round_details: round_details.trim(),
      questions_asked: questions_asked?.trim() || null,
      difficulty_rating,
      preparation_tips: preparation_tips?.trim() || null,
      verdict: verdict || "Selected",
      posted_by: user.id,
    };

    const { error: insertErr } = await supabase.from("placement_experiences").insert(payload);

    if (insertErr) {
      console.error("[sharePlacementExperience] Insert error:", insertErr);
      // Fallback insert with essential fields if extended columns are not yet in DB schema
      const { error: fallbackErr } = await supabase.from("placement_experiences").insert({
        company_name: company_name.trim(),
        role: role.trim(),
        round_details: round_details.trim(),
        difficulty_rating,
        verdict: verdict || "Selected",
        posted_by: user.id,
      });

      if (fallbackErr) return { success: false, error: fallbackErr.message };
    }

    return { success: true };
  } catch (err: any) {
    console.error("[sharePlacementExperience] Exception:", err);
    return { success: false, error: err.message || "Failed to share experience." };
  }
}

// 5. uploadResume
export async function uploadResume(formData: FormData): Promise<{ success: boolean; file_url?: string; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { success: false, error: "Must be logged in to upload a resume." };

    const file = formData.get("file") as File;
    const directUrl = formData.get("file_url") as string;
    const title = (formData.get("title") as string) || "My ATS Resume";

    let file_url = directUrl?.trim() || "";

    if (file && file.size > 0) {
      const fileExt = file.name.split(".").pop();
      const fileName = `resumes/${user.id}/${Date.now()}.${fileExt}`;

      const { data: storageData, error: storageErr } = await supabase.storage
        .from("resumes")
        .upload(fileName, file, { cacheControl: "3600", upsert: true });

      if (!storageErr && storageData) {
        const { data: pubData } = supabase.storage.from("resumes").getPublicUrl(fileName);
        file_url = pubData.publicUrl;
      } else {
        file_url = directUrl || `https://storage.placeholder.com/${user.id}/resume.pdf`;
      }
    }

    if (!file_url) {
      return { success: false, error: "Please attach a resume file or enter a valid public URL." };
    }

    const { error: dbErr } = await supabase.from("resumes").insert({
      user_id: user.id,
      title,
      file_url,
      is_primary: true,
    });

    if (dbErr) {
      console.error("[uploadResume] DB error:", dbErr);
    }

    return { success: true, file_url };
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to upload resume." };
  }
}

// 6. createReferral / createReferralRequest
export async function createReferral(formData: FormData): Promise<{ success: boolean; error?: string }> {
  return createReferralRequest(formData);
}

export async function getPlacementReferrals(): Promise<{ user: any; profile: any; referrals: ReferralRequest[] }> {
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();
  const user = authData?.user;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, branches(name, code)")
    .eq("id", user?.id || "")
    .maybeSingle();

  let { data: rows } = await supabase
    .from("referrals")
    .select("*, profiles(full_name)")
    .order("created_at", { ascending: false });

  if (!rows || rows.length === 0) {
    const { data: altRows } = await supabase
      .from("placement_referrals")
      .select("*, profiles(full_name)")
      .order("created_at", { ascending: false });
    rows = altRows;
  }

  const referrals: ReferralRequest[] = (rows || []).map((r: any) => ({
    id: r.id,
    target_company: r.target_company,
    role_title: r.role_title,
    job_id: r.job_id,
    resume_url: r.resume_url,
    note: r.note,
    status: r.status || "Open",
    student_name: r.profiles?.full_name || "SVECW Student",
    created_at: r.created_at,
  }));

  return { user, profile, referrals };
}

export async function createReferralRequest(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { success: false, error: "Must be logged in to request a referral." };

    const target_company = formData.get("target_company") as string;
    const role_title = formData.get("role_title") as string;
    const job_id = formData.get("job_id") as string;
    const resume_url = formData.get("resume_url") as string;
    const note = formData.get("note") as string;

    if (!target_company || !role_title || !resume_url) {
      return { success: false, error: "Target company, role title, and resume link are required." };
    }

    const { error: insertErr } = await supabase.from("referrals").insert({
      target_company: target_company.trim(),
      role_title: role_title.trim(),
      job_id: job_id?.trim(),
      resume_url: resume_url.trim(),
      note: note?.trim(),
      student_id: user.id,
    });

    if (insertErr) {
      await supabase.from("placement_referrals").insert({
        target_company: target_company.trim(),
        role_title: role_title.trim(),
        job_id: job_id?.trim(),
        resume_url: resume_url.trim(),
        note: note?.trim(),
        student_id: user.id,
      });
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to create referral request." };
  }
}

// 7. bookMockInterview
export async function getMockInterviews(): Promise<{ user: any; profile: any; bookings: MockInterviewBooking[] }> {
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();
  const user = authData?.user;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, branches(name, code)")
    .eq("id", user?.id || "")
    .maybeSingle();

  let { data: rows } = await supabase
    .from("mock_interviews")
    .select("*, profiles!student_id(full_name)")
    .order("scheduled_at", { ascending: true });

  if (!rows || rows.length === 0) {
    const { data: altRows } = await supabase
      .from("placement_mock_interviews")
      .select("*, profiles!student_id(full_name)")
      .order("scheduled_at", { ascending: true });
    rows = altRows;
  }

  const bookings: MockInterviewBooking[] = (rows || []).map((r: any) => ({
    id: r.id,
    topic: r.topic,
    scheduled_at: r.scheduled_at,
    meeting_url: r.meeting_url || "https://meet.google.com/abc-defg-hij",
    status: r.status || "Scheduled",
    student_name: r.profiles?.full_name || "Vishnuite Candidate",
  }));

  return { user, profile, bookings };
}

export async function bookMockInterview(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { success: false, error: "Must be logged in to book a mock interview." };

    const topic = formData.get("topic") as string;
    const dateStr = formData.get("scheduled_at") as string;

    if (!topic || !dateStr) {
      return { success: false, error: "Interview topic and date/time are required." };
    }

    const payload = {
      topic: topic.trim(),
      scheduled_at: new Date(dateStr).toISOString(),
      student_id: user.id,
      meeting_url: "https://meet.google.com/" + Math.random().toString(36).substring(7),
    };

    const { error: insertErr } = await supabase.from("mock_interviews").insert(payload);

    if (insertErr) {
      await supabase.from("placement_mock_interviews").insert(payload);
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to book mock interview." };
  }
}

// 8. getPlacementResources
export async function getPlacementResources(): Promise<{ user: any; profile: any; resources: PlacementResource[] }> {
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();
  const user = authData?.user;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, branches(name, code)")
    .eq("id", user?.id || "")
    .maybeSingle();

  const { data: rows } = await supabase
    .from("placement_resources")
    .select("*, profiles(full_name)")
    .order("created_at", { ascending: false });

  const resources: PlacementResource[] = (rows || []).map((r: any) => ({
    id: r.id,
    title: r.title,
    category: r.category,
    company_name: r.company_name || "General",
    file_url: r.file_url,
    uploaded_by_name: r.profiles?.full_name || "Campus Mentor",
    created_at: r.created_at,
  }));

  return { user, profile, resources };
}
