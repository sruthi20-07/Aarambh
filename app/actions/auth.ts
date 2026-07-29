"use server";

import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { LoginInput, SignupInput, loginSchema, signupSchema } from "@/lib/validations/auth";
import { mapToUserFriendlyError } from "@/lib/errors/handle-error";

export interface Branch {
  id: string;
  name: string;
  code: string;
}

export interface ActionResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  accountExists?: boolean;
  partialProfileFailure?: boolean;
  status?: number;
}

const FALLBACK_BRANCHES: Branch[] = [
  { id: "11111111-1111-1111-1111-111111111111", name: "Computer Science & Engineering", code: "CSE" },
  { id: "22222222-2222-2222-2222-222222222222", name: "Information Technology", code: "IT" },
  { id: "33333333-3333-3333-3333-333333333333", name: "Electronics & Communication Engineering", code: "ECE" },
  { id: "44444444-4444-4444-4444-444444444444", name: "Electrical & Electronics Engineering", code: "EEE" },
  { id: "55555555-5555-5555-5555-555555555555", name: "Mechanical Engineering", code: "MECH" },
  { id: "66666666-6666-6666-6666-666666666666", name: "Civil Engineering", code: "CIVIL" },
];

export const getBranches = cache(async (): Promise<{ data: Branch[] | null; error: string | null }> => {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("branches")
      .select("id, name, code")
      .order("name", { ascending: true });

    if (error || !data || data.length === 0) {
      return { data: FALLBACK_BRANCHES, error: null };
    }

    return { data, error: null };
  } catch (err: any) {
    console.error("[getBranches] Unhandled Exception:", err);
    return { data: FALLBACK_BRANCHES, error: null };
  }
});

export async function signUpUser(input: SignupInput): Promise<ActionResponse> {
  const validation = signupSchema.safeParse(input);
  if (!validation.success) {
    const firstError = validation.error.issues[0]?.message || "All fields are required";
    return { success: false, error: firstError, status: 400 };
  }

  const { fullName, email, password, rollNumber, branchId, year } = validation.data;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceKey) {
    console.error("[signUpUser] CRITICAL STOP: SUPABASE_SERVICE_ROLE_KEY is missing!");
    return { success: false, error: "Server Configuration Error: SUPABASE_SERVICE_ROLE_KEY is missing.", status: 500 };
  }

  const adminSupabase = createAdminClient();

  try {
    // Pre-check Roll Number in profiles table
    const { data: existingRoll } = await adminSupabase
      .from("profiles")
      .select("id")
      .ilike("roll_number", rollNumber.trim())
      .maybeSingle();

    if (existingRoll) {
      return {
        success: false,
        accountExists: true,
        error: "This roll number is already registered to another account. Please sign in instead.",
        status: 409,
      };
    }

    // Foreign Key Pre-validation for branch_id
    let validBranchId: string | null = null;
    if (branchId && branchId.length > 10) {
      const { data: bRow } = await adminSupabase
        .from("branches")
        .select("id")
        .eq("id", branchId)
        .maybeSingle();

      if (bRow) {
        validBranchId = bRow.id;
      } else {
        const { data: fallbackB } = await adminSupabase
          .from("branches")
          .select("id")
          .limit(1)
          .maybeSingle();
        validBranchId = fallbackB?.id || null;
      }
    }

    // Create Auth User via Supabase Auth
    const supabase = await createClient();
    const { data: authData, error: authErr } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
          roll_number: rollNumber.trim(),
        },
      },
    });

    if (authErr) {
      const errStr = (authErr.message || "").toLowerCase();
      if (errStr.includes("already registered") || errStr.includes("user_already_exists")) {
        return {
          success: false,
          accountExists: true,
          error: "This email is already registered. Please sign in instead.",
          status: 409,
        };
      }
      return { success: false, error: mapToUserFriendlyError(authErr), status: 400 };
    }

    if (!authData?.user) {
      return { success: false, error: "Unable to create your authentication account. Please try again.", status: 500 };
    }

    // Construct Profile Payload with exact matching database columns
    const profilePayload = {
      id: authData.user.id,
      full_name: fullName.trim(),
      roll_number: rollNumber.trim(),
      branch_id: validBranchId,
      year: Number(year),
      role: "student",
    };

    // Perform Profile Insertion via Service Role Admin Client
    const { data: profileData, error: profileErr } = await adminSupabase
      .from("profiles")
      .upsert(profilePayload, { onConflict: "id" })
      .select();

    // Rollback Auth User if Profile Creation Fails
    if (profileErr) {
      console.error("[signUpUser] Profile Insertion Failed! Initiating Auth Rollback.");
      try {
        await adminSupabase.auth.admin.deleteUser(authData.user.id);
      } catch (rollbackErr: any) {
        console.error("[signUpUser] Auth User Rollback Failed:", rollbackErr);
      }

      const exactDbError = profileErr.message || profileErr.details || profileErr.hint || "PostgreSQL rejected insertion";
      return {
        success: false,
        error: `Profile Creation Failed (${profileErr.code || "DB_ERR"}): ${exactDbError}`,
        status: 500,
      };
    }

    // Mark roll number registered in verified_roll_numbers if table present
    try {
      await adminSupabase
        .from("verified_roll_numbers")
        .update({ is_registered: true })
        .eq("roll_number", rollNumber.trim());
    } catch {
      // Table optional
    }

    return {
      success: true,
      message: "Registration Successful! Your account has been created.",
      data: { userId: authData.user.id, email: email.trim() },
      status: 201,
    };
  } catch (err: any) {
    console.error("[signUpUser] Unhandled Exception during signup:", err);
    return { success: false, error: err.message || "An unexpected error occurred during registration.", status: 500 };
  }
}

export async function signInUser(input: LoginInput): Promise<ActionResponse> {
  const validation = loginSchema.safeParse(input);
  if (!validation.success) {
    const firstError = validation.error.issues[0]?.message || "Email and password are required";
    return { success: false, error: firstError, status: 400 };
  }

  const { email, password } = validation.data;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      console.error("[signInUser] Supabase Auth Error:", JSON.stringify(error, null, 2));
      return { success: false, error: mapToUserFriendlyError(error), status: 401 };
    }

    if (!data.user) {
      return { success: false, error: "Invalid login credentials.", status: 401 };
    }

    // VERIFY LOGIN & AUTO-REPAIR MISSING PROFILE
    const adminSupabase = createAdminClient();
    const { data: userProfile } = await adminSupabase
      .from("profiles")
      .select("id")
      .eq("id", data.user.id)
      .maybeSingle();

    if (!userProfile) {
      console.warn("[signInUser] Profile missing for logged-in user. Auto-repairing profile record...");
      const userMeta = data.user.user_metadata || {};
      await adminSupabase.from("profiles").upsert(
        {
          id: data.user.id,
          full_name: userMeta.full_name || email.split("@")[0],
          roll_number: userMeta.roll_number || null,
          role: "student",
          year: 1,
        },
        { onConflict: "id" }
      );
    }

    return { success: true, message: "Login successful.", data: { userId: data.user.id }, status: 200 };
  } catch (err: any) {
    console.error("[signInUser] Unhandled Error:", err);
    return { success: false, error: mapToUserFriendlyError(err), status: 500 };
  }
}

export async function resetPassword(email: string): Promise<ActionResponse> {
  if (!email) {
    return { success: false, error: "College email address is required.", status: 400 };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    if (error) {
      console.error("[resetPassword] Supabase Error:", JSON.stringify(error, null, 2));
      return { success: false, error: mapToUserFriendlyError(error), status: 400 };
    }
    return { success: true, message: "Password reset link sent to your college email.", status: 200 };
  } catch (err: any) {
    console.error("[resetPassword] Unhandled Error:", err);
    return { success: false, error: mapToUserFriendlyError(err), status: 500 };
  }
}

export async function signOutUser(): Promise<ActionResponse> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("[signOutUser] Error:", JSON.stringify(error, null, 2));
      return { success: false, error: mapToUserFriendlyError(error), status: 400 };
    }
    return { success: true, message: "Signed out successfully.", status: 200 };
  } catch (err: any) {
    console.error("[signOutUser] Unhandled Exception:", err);
    return { success: false, error: mapToUserFriendlyError(err), status: 500 };
  }
}
