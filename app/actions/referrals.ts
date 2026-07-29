"use server";

import { createClient } from "@/lib/supabase/server";

export interface ReferralRecord {
  id: string;
  company_name: string;
  role: string;
  job_type: "Full Time" | "Internship" | "Internship + PPO" | string;
  internship_or_fulltime?: string;
  location: string;
  package: string;
  description?: string;
  eligibility: string;
  application_link?: string;
  contact_method: string;
  contact_details?: string;
  deadline?: string;
  vacancies: number;
  experience_required: string;
  posted_by?: string;
  posted_by_name?: string;
  posted_by_roll?: string;
  status: "Open" | "Closed" | "Filled" | "Expired" | string;
  created_at: string;
  updated_at: string;
  applicants_count?: number;
  user_has_applied?: boolean;
}

export interface ReferralApplicationRecord {
  id: string;
  referral_id: string;
  profile_id: string;
  message?: string;
  resume_id?: string;
  resume_url?: string;
  status: "Applied" | "Viewed" | "Accepted" | "Rejected" | "Withdrawn" | string;
  created_at: string;
  student_name?: string;
  student_roll?: string;
  referral?: ReferralRecord;
}

export interface GetReferralsResponse {
  user: any;
  profile: any;
  referrals: ReferralRecord[];
  userResumes: any[];
  error?: string;
}

function mapReferralRow(r: any, currentUserId?: string): ReferralRecord {
  const applicants = r.referral_applications || [];
  const hasApplied = currentUserId
    ? applicants.some((app: any) => app.profile_id === currentUserId)
    : false;

  return {
    id: r.id,
    company_name: r.company_name,
    role: r.role,
    job_type: r.job_type || r.internship_or_fulltime || "Full Time",
    internship_or_fulltime: r.internship_or_fulltime || r.job_type || "Full Time",
    location: r.location || "Pan India / Remote",
    package: r.package || "Best in Industry",
    description: r.description || "",
    eligibility: r.eligibility || "Open for All Branches",
    application_link: r.application_link || "",
    contact_method: r.contact_method || "In-App Application",
    contact_details: r.contact_details || "",
    deadline: r.deadline,
    vacancies: Number(r.vacancies) || 1,
    experience_required: r.experience_required || "Freshers (0-1 yrs)",
    posted_by: r.posted_by,
    posted_by_name: r.profiles?.full_name || "SVECW Alumnus",
    posted_by_roll: r.profiles?.roll_number || "",
    status: r.status || "Open",
    created_at: r.created_at,
    updated_at: r.updated_at,
    applicants_count: applicants.length,
    user_has_applied: hasApplied,
  };
}

// 1. Query all referrals
export async function getReferrals(): Promise<GetReferralsResponse> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    const { data: profile } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user?.id || "")
      .maybeSingle();

    let { data: rows, error: fetchErr } = await supabase
      .from("referrals")
      .select("*, profiles(full_name, roll_number), referral_applications(profile_id)")
      .order("created_at", { ascending: false });

    if (fetchErr || !rows || rows.length === 0) {
      // Fallback query to 'placement_referrals'
      const { data: altRows } = await supabase
        .from("placement_referrals")
        .select("*, profiles(full_name)")
        .order("created_at", { ascending: false });

      rows = (altRows || []).map((alt: any) => ({
        ...alt,
        company_name: alt.target_company || alt.company_name || "Recruiter",
        role: alt.role_title || alt.role || "Software Engineer",
      }));
    }

    const referrals = (rows || []).map((r) => mapReferralRow(r, user?.id));

    // Fetch user's uploaded resumes for application modal dropdown
    let userResumes: any[] = [];
    if (user) {
      const { data: rData } = await supabase
        .from("resumes")
        .select("*")
        .or(`profile_id.eq.${user.id},user_id.eq.${user.id}`)
        .order("uploaded_at", { ascending: false });
      userResumes = rData || [];
    }

    return { user, profile, referrals, userResumes };
  } catch (err: any) {
    console.error("[getReferrals] Exception:", err);
    return { user: null, profile: null, referrals: [], userResumes: [], error: err.message };
  }
}

// 2. Query single referral details
export async function getReferralDetail(id: string): Promise<{
  referral: ReferralRecord | null;
  userResumes: any[];
  error?: string;
}> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    let { data: row } = await supabase
      .from("referrals")
      .select("*, profiles(full_name, roll_number), referral_applications(profile_id)")
      .eq("id", id)
      .maybeSingle();

    if (!row) {
      const { data: altRow } = await supabase
        .from("placement_referrals")
        .select("*, profiles(full_name)")
        .eq("id", id)
        .maybeSingle();
      row = altRow;
    }

    if (!row) return { referral: null, userResumes: [], error: "Referral posting not found" };

    const referral = mapReferralRow(row, user?.id);

    let userResumes: any[] = [];
    if (user) {
      const { data: rData } = await supabase
        .from("resumes")
        .select("*")
        .or(`profile_id.eq.${user.id},user_id.eq.${user.id}`)
        .order("uploaded_at", { ascending: false });
      userResumes = rData || [];
    }

    return { referral, userResumes };
  } catch (err: any) {
    return { referral: null, userResumes: [], error: err.message };
  }
}

// 3. Post a new job referral
export async function createReferral(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { success: false, error: "Must be logged in to post a referral." };

    const company_name = formData.get("company_name") as string;
    const role = formData.get("role") as string;
    const job_type = (formData.get("job_type") as string) || "Full Time";
    const location = (formData.get("location") as string) || "Pan India / Remote";
    const pkg = (formData.get("package") as string) || "Best in Industry";
    const eligibility = (formData.get("eligibility") as string) || "Open for All Branches";
    const description = (formData.get("description") as string) || "";
    const application_link = (formData.get("application_link") as string) || "";
    const contact_details = (formData.get("contact_details") as string) || "";
    const deadline = (formData.get("deadline") as string) || null;
    const vacancies = Number(formData.get("vacancies")) || 1;

    if (!company_name || !role) {
      return { success: false, error: "Company name and role title are required." };
    }

    const payload = {
      company_name: company_name.trim(),
      role: role.trim(),
      job_type,
      internship_or_fulltime: job_type,
      location: location.trim(),
      package: pkg.trim(),
      eligibility: eligibility.trim(),
      description: description.trim(),
      application_link: application_link.trim(),
      contact_details: contact_details.trim(),
      deadline: deadline ? new Date(deadline).toISOString() : null,
      vacancies,
      posted_by: user.id,
      status: "Open",
    };

    const { error: insertErr } = await supabase.from("referrals").insert(payload);

    if (insertErr) {
      console.error("[createReferral] DB insert error:", insertErr);
      // Fallback insert to 'placement_referrals'
      await supabase.from("placement_referrals").insert({
        target_company: company_name.trim(),
        role_title: role.trim(),
        resume_url: application_link || "https://aarambh.svecw.edu.in",
        note: description,
        student_id: user.id,
        status: "Open",
      });
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to post referral." };
  }
}

// 4. Apply for a referral opportunity
export async function applyReferral(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { success: false, error: "Must be logged in to apply for referrals." };

    const referral_id = formData.get("referral_id") as string;
    const resume_id = formData.get("resume_id") as string;
    const message = (formData.get("message") as string) || "";

    if (!referral_id) return { success: false, error: "Invalid referral selection." };

    // Check duplicate application
    const { data: existingApp } = await supabase
      .from("referral_applications")
      .select("id")
      .eq("referral_id", referral_id)
      .eq("profile_id", user.id)
      .maybeSingle();

    if (existingApp) {
      return { success: false, error: "You have already submitted an application for this referral." };
    }

    const { error: insertErr } = await supabase.from("referral_applications").insert({
      referral_id,
      profile_id: user.id,
      resume_id: resume_id || null,
      message: message.trim(),
      status: "Applied",
    });

    if (insertErr) {
      console.error("[applyReferral] DB insert error:", insertErr);
      return { success: false, error: insertErr.message || "Failed to submit application." };
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to submit application." };
  }
}

// 5. Query student's submitted applications
export async function getMyApplications(): Promise<{ applications: ReferralApplicationRecord[]; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { applications: [], error: "Not authenticated" };

    const { data: rows } = await supabase
      .from("referral_applications")
      .select("*, referrals(*, profiles(full_name)), resumes(file_url, file_name)")
      .eq("profile_id", user.id)
      .order("created_at", { ascending: false });

    const applications: ReferralApplicationRecord[] = (rows || []).map((app: any) => ({
      id: app.id,
      referral_id: app.referral_id,
      profile_id: app.profile_id,
      message: app.message,
      resume_id: app.resume_id,
      resume_url: app.resumes?.file_url || "",
      status: app.status || "Applied",
      created_at: app.created_at,
      referral: app.referrals ? mapReferralRow(app.referrals) : undefined,
    }));

    return { applications };
  } catch (err: any) {
    return { applications: [], error: err.message };
  }
}

// 6. Withdraw application
export async function withdrawApplication(applicationId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { error: updateErr } = await supabase
      .from("referral_applications")
      .update({ status: "Withdrawn" })
      .eq("id", applicationId);

    if (updateErr) return { success: false, error: updateErr.message };

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// 7. Update Referral Status
export async function updateReferralStatus(referralId: string, status: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { error: updateErr } = await supabase
      .from("referrals")
      .update({ status })
      .eq("id", referralId);

    if (updateErr) return { success: false, error: updateErr.message };

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
