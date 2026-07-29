"use server";

import { createClient } from "@/lib/supabase/server";

export interface ClubItem {
  id: string;
  name: string;
  category: "technical" | "non_technical" | string;
  description?: string;
  logo_url?: string;
  contact_email?: string;
  is_recruiting: boolean;
  lead_id?: string;
  created_at?: string;
}

export interface ClubMember {
  id: string;
  club_id: string;
  user_id: string;
  role?: string;
  joined_at?: string;
  member_name?: string;
  roll_number?: string;
}

export interface ClubsListData {
  user: any;
  profile: any;
  clubs: ClubItem[];
  error?: string;
}

export interface ClubDetailData {
  user: any;
  profile: any;
  club: ClubItem | null;
  members: ClubMember[];
  isAdmin: boolean;
  error?: string;
}

export async function getClubsData(): Promise<ClubsListData> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return {
        user: null,
        profile: null,
        clubs: [],
        error: "Not authenticated",
      };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user.id)
      .maybeSingle();

    const { data: clubRows, error: clubsErr } = await supabase
      .from("clubs")
      .select("*")
      .order("name", { ascending: true });

    console.log("[getClubsData] Raw Supabase query error:", clubsErr);
    console.log("[getClubsData] Raw Supabase returned row count:", clubRows?.length ?? 0);
    console.log("[getClubsData] Raw Supabase club rows:", JSON.stringify(clubRows, null, 2));

    let clubs: ClubItem[] = [];
    if (clubsErr) {
      console.error("[getClubsData] Error querying clubs:", clubsErr.message);
    } else if (clubRows) {
      clubs = clubRows.map((row: any) => {
        const rawCat = (row.category || "").toString().toLowerCase().trim();
        const isTech = rawCat === "technical" || rawCat.includes("tech") && !rawCat.includes("non");
        return {
          id: row.id,
          name: row.name || "Campus Club",
          category: isTech ? "technical" : "non_technical",
          description: row.description,
          logo_url: row.logo_url,
          contact_email: row.contact_email,
          is_recruiting: row.is_recruiting || false,
          lead_id: row.lead_id,
          created_at: row.created_at,
        };
      });
    }

    return {
      user,
      profile,
      clubs,
    };
  } catch (err: any) {
    console.error("[getClubsData] Unhandled error:", err);
    return {
      user: null,
      profile: null,
      clubs: [],
      error: err.message || "Failed to load club directory",
    };
  }
}

export async function getClubDetail(clubId: string): Promise<ClubDetailData> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return {
        user: null,
        profile: null,
        club: null,
        members: [],
        isAdmin: false,
        error: "Not authenticated",
      };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user.id)
      .maybeSingle();

    // 1. Query Club Record
    const { data: row, error: clubErr } = await supabase
      .from("clubs")
      .select("*")
      .eq("id", clubId)
      .maybeSingle();

    if (clubErr || !row) {
      console.error("[getClubDetail] Error querying club:", clubErr);
      return { user, profile, club: null, members: [], isAdmin: false, error: "Club not found." };
    }

    const rawCat = (row.category || "").toString().toLowerCase().trim();
    const isTech = rawCat === "technical" || (rawCat.includes("tech") && !rawCat.includes("non"));

    const club: ClubItem = {
      id: row.id,
      name: row.name || "Campus Club",
      category: isTech ? "technical" : "non_technical",
      description: row.description,
      logo_url: row.logo_url,
      contact_email: row.contact_email,
      is_recruiting: row.is_recruiting || false,
      lead_id: row.lead_id,
      created_at: row.created_at,
    };

    // Check if logged in user is admin: role is 'club_admin' or user.id matches lead_id
    const isAdmin = profile?.role === "club_admin" || profile?.role === "admin" || user.id === row.lead_id;

    // 2. Query Club Members joined with profiles
    const { data: memberRows, error: memberErr } = await supabase
      .from("club_members")
      .select("*, profiles(full_name, roll_number)")
      .eq("club_id", clubId);

    let members: ClubMember[] = [];
    if (!memberErr && memberRows) {
      members = memberRows.map((m: any) => ({
        id: m.id,
        club_id: m.club_id,
        user_id: m.user_id,
        role: m.role || "Member",
        joined_at: m.joined_at,
        member_name: m.profiles?.full_name || "Vishnuite Member",
        roll_number: m.profiles?.roll_number || "",
      }));
    }

    return {
      user,
      profile,
      club,
      members,
      isAdmin,
    };
  } catch (err: any) {
    console.error("[getClubDetail] Unhandled error:", err);
    return {
      user: null,
      profile: null,
      club: null,
      members: [],
      isAdmin: false,
      error: err.message || "Failed to load club details",
    };
  }
}

export async function updateClubDetails(clubId: string, formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return { success: false, error: "Must be logged in to edit club details." };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    const { data: club } = await supabase
      .from("clubs")
      .select("lead_id")
      .eq("id", clubId)
      .maybeSingle();

    const isAdmin = profile?.role === "club_admin" || profile?.role === "admin" || user.id === club?.lead_id;

    if (!isAdmin) {
      return { success: false, error: "Unauthorized: Only club admins can edit club details." };
    }

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const contact_email = formData.get("contact_email") as string;
    const logo_url = formData.get("logo_url") as string;
    const is_recruiting = formData.get("is_recruiting") === "true";

    if (!name) {
      return { success: false, error: "Club name is required." };
    }

    const { error: updateErr } = await supabase
      .from("clubs")
      .update({
        name,
        description,
        contact_email,
        logo_url,
        is_recruiting,
      })
      .eq("id", clubId);

    if (updateErr) {
      console.error("[updateClubDetails] Error updating club:", updateErr);
      return { success: false, error: updateErr.message };
    }

    return { success: true };
  } catch (err: any) {
    console.error("[updateClubDetails] Unhandled error:", err);
    return { success: false, error: err.message || "Failed to update club details." };
  }
}
