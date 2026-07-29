"use server";

import { createClient } from "@/lib/supabase/server";

export interface LeaderboardUser {
  id: string;
  full_name: string;
  roll_number?: string;
  branch_code?: string;
  points: number;
  rank: number;
}

export interface GamificationData {
  user: any;
  profile: any;
  userPoints: number;
  userRank: number;
  topLeaderboard: LeaderboardUser[];
  error?: string;
}

export async function getGamificationData(): Promise<GamificationData> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
      return {
        user: null,
        profile: null,
        userPoints: 0,
        userRank: 0,
        topLeaderboard: [],
        error: "Not authenticated",
      };
    }

    // 1. Fetch Profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user.id)
      .maybeSingle();

    const userPoints = profile?.points || 0;

    // 2. Fetch Top 10 profiles ordered by points DESC
    const { data: rows, error: lbErr } = await supabase
      .from("profiles")
      .select("id, full_name, roll_number, points, branches(code)")
      .order("points", { ascending: false })
      .order("full_name", { ascending: true })
      .limit(10);

    let topLeaderboard: LeaderboardUser[] = [];
    if (lbErr) {
      console.error("[getGamificationData] Error querying leaderboard:", lbErr);
    } else if (rows) {
      topLeaderboard = rows.map((r: any, idx: number) => ({
        id: r.id,
        full_name: r.full_name || "Vishnuite Student",
        roll_number: r.roll_number || "",
        branch_code: r.branches?.code || "DEPT",
        points: r.points || 0,
        rank: idx + 1,
      }));
    }

    // 3. Compute user rank position
    let userRank = topLeaderboard.findIndex((u) => u.id === user.id) + 1;
    if (userRank === 0) {
      const { count } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .gt("points", userPoints);
      userRank = (count || 0) + 1;
    }

    return {
      user,
      profile,
      userPoints,
      userRank,
      topLeaderboard,
    };
  } catch (err: any) {
    console.error("[getGamificationData] Unhandled error:", err);
    return {
      user: null,
      profile: null,
      userPoints: 0,
      userRank: 0,
      topLeaderboard: [],
      error: err.message || "Failed to load leaderboard data",
    };
  }
}
