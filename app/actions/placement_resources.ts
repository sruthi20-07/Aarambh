"use server";

import { createClient } from "@/lib/supabase/server";

export interface PlacementResourceRecord {
  id: string;
  title: string;
  description?: string;
  resource_type: "PDF" | "Link" | "YouTube" | "PPT" | "DOCX" | "ZIP" | string;
  category:
    | "Aptitude Material"
    | "DSA Sheets"
    | "Core Subjects"
    | "Resume Templates"
    | "Interview Preparation PDFs"
    | "HR Questions"
    | "OA Preparation"
    | "YouTube Playlist"
    | "Website"
    | "Google Drive Folder"
    | "Previous Placement Papers"
    | string;
  company_id?: string;
  company_name?: string;
  uploaded_by?: string;
  file_url?: string;
  external_url?: string;
  storage_path?: string;
  subject?: string;
  difficulty: "Easy" | "Medium" | "Hard" | string;
  is_featured: boolean;
  downloads: number;
  created_at: string;
  updated_at: string;
  uploaded_by_name?: string;
}

export interface GetResourcesResponse {
  user: any;
  profile: any;
  resources: PlacementResourceRecord[];
  featuredResources: PlacementResourceRecord[];
  error?: string;
}

function mapResourceRow(r: any): PlacementResourceRecord {
  return {
    id: r.id,
    title: r.title,
    description: r.description || "",
    resource_type: r.resource_type || "PDF",
    category: r.category || "Aptitude Material",
    company_id: r.company_id,
    company_name: r.company_name || "General",
    uploaded_by: r.uploaded_by,
    file_url: r.file_url || r.external_url || "#",
    external_url: r.external_url || "",
    storage_path: r.storage_path || "",
    subject: r.subject || "",
    difficulty: r.difficulty || "Medium",
    is_featured: r.is_featured ?? false,
    downloads: Number(r.downloads) || 0,
    created_at: r.created_at,
    updated_at: r.updated_at,
    uploaded_by_name: r.profiles?.full_name || "Senior Vishnuite",
  };
}

// 1. Query all placement resources & featured items
export async function getResources(): Promise<GetResourcesResponse> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    const { data: profile } = await supabase
      .from("profiles")
      .select("*, branches(name, code)")
      .eq("id", user?.id || "")
      .maybeSingle();

    const { data: rows, error: fetchErr } = await supabase
      .from("placement_resources")
      .select("*, profiles(full_name)")
      .order("created_at", { ascending: false });

    if (fetchErr) {
      console.error("[getResources] Error:", fetchErr);
    }

    const resources = (rows || []).map(mapResourceRow);

    // Select featured resources (is_featured = true or top downloaded)
    const featuredResources = resources
      .filter((r) => r.is_featured)
      .slice(0, 4);

    const fallbackFeatured =
      featuredResources.length > 0
        ? featuredResources
        : [...resources].sort((a, b) => b.downloads - a.downloads).slice(0, 4);

    return {
      user,
      profile,
      resources,
      featuredResources: fallbackFeatured,
    };
  } catch (err: any) {
    console.error("[getResources] Exception:", err);
    return { user: null, profile: null, resources: [], featuredResources: [], error: err.message };
  }
}

// 2. Query featured resources
export async function getFeaturedResources(): Promise<PlacementResourceRecord[]> {
  const data = await getResources();
  return data.featuredResources;
}

// 3. Query company-specific resources
export async function getCompanyResources(companyIdOrName: string): Promise<PlacementResourceRecord[]> {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("placement_resources")
    .select("*, profiles(full_name)")
    .or(`company_id.eq.${companyIdOrName},company_name.ilike.%${companyIdOrName}%`)
    .order("created_at", { ascending: false });

  return (rows || []).map(mapResourceRow);
}

// 4. Query single resource detail & related items
export async function getResourceDetail(id: string): Promise<{
  resource: PlacementResourceRecord | null;
  relatedResources: PlacementResourceRecord[];
  error?: string;
}> {
  try {
    const supabase = await createClient();
    const { data: row } = await supabase
      .from("placement_resources")
      .select("*, profiles(full_name)")
      .eq("id", id)
      .maybeSingle();

    if (!row) return { resource: null, relatedResources: [], error: "Resource not found" };

    const resource = mapResourceRow(row);

    // Related resources in same category or company
    const { data: relatedRows } = await supabase
      .from("placement_resources")
      .select("*, profiles(full_name)")
      .neq("id", id)
      .or(`category.eq.${resource.category},company_name.eq.${resource.company_name}`)
      .order("downloads", { ascending: false })
      .limit(3);

    const relatedResources = (relatedRows || []).map(mapResourceRow);

    return { resource, relatedResources };
  } catch (err: any) {
    return { resource: null, relatedResources: [], error: err.message };
  }
}

// 5. Upload Placement Resource
export async function uploadPlacementResource(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { success: false, error: "Must be logged in to upload resources." };

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const company_name = (formData.get("company_name") as string) || "General";
    const difficulty = (formData.get("difficulty") as string) || "Medium";
    const external_url = (formData.get("external_url") as string) || "";
    const file = formData.get("file") as File;

    if (!title || !category) {
      return { success: false, error: "Resource title and category are required." };
    }

    let file_url = external_url.trim();
    let resource_type = "Link";
    let storage_path = "";

    if (external_url.includes("youtube.com") || external_url.includes("youtu.be")) {
      resource_type = "YouTube";
    }

    if (file && file.size > 0) {
      // Validate max size 20 MB (20 * 1024 * 1024 bytes)
      const MAX_SIZE_BYTES = 20 * 1024 * 1024;
      if (file.size > MAX_SIZE_BYTES) {
        return { success: false, error: "File size exceeds 20 MB limit. Please compress your document or use a link." };
      }

      const fileExt = file.name.split(".").pop()?.toLowerCase() || "pdf";
      if (["pdf"].includes(fileExt)) resource_type = "PDF";
      else if (["ppt", "pptx"].includes(fileExt)) resource_type = "PPT";
      else if (["doc", "docx"].includes(fileExt)) resource_type = "DOCX";
      else if (["zip", "rar"].includes(fileExt)) resource_type = "ZIP";
      else resource_type = "PDF";

      const subFolder = company_name.toLowerCase().replace(/[^a-z0-9]/g, "_");
      storage_path = `${subFolder}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

      const { data: storageData, error: storageErr } = await supabase.storage
        .from("placement-resources")
        .upload(storage_path, file, { cacheControl: "3600", upsert: true });

      if (!storageErr && storageData) {
        const { data: pubData } = supabase.storage.from("placement-resources").getPublicUrl(storage_path);
        file_url = pubData.publicUrl;
      } else {
        const { data: pubData } = supabase.storage.from("placement-resources").getPublicUrl(storage_path);
        file_url = pubData?.publicUrl || external_url || `https://storage.placeholder.com/${subFolder}/${file.name}`;
      }
    }

    if (!file_url) {
      return { success: false, error: "Please attach a file (PDF/PPT/ZIP <= 20MB) or provide an external URL." };
    }

    const { error: insertErr } = await supabase.from("placement_resources").insert({
      title: title.trim(),
      description: description?.trim() || "",
      category: category.trim(),
      resource_type,
      company_name: company_name.trim(),
      difficulty,
      file_url,
      external_url: external_url.trim(),
      storage_path,
      uploaded_by: user.id,
      downloads: 0,
      is_featured: false,
    });

    if (insertErr) {
      console.error("[uploadPlacementResource] DB insert error:", insertErr);
      return { success: false, error: insertErr.message || "Failed to save placement resource." };
    }

    return { success: true };
  } catch (err: any) {
    console.error("[uploadPlacementResource] Exception:", err);
    return { success: false, error: err.message || "Failed to upload resource." };
  }
}

// 6. Delete Resource
export async function deletePlacementResource(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) return { success: false, error: "Must be logged in to delete resource." };

    const { error: deleteErr } = await supabase
      .from("placement_resources")
      .delete()
      .eq("id", id);

    if (deleteErr) return { success: false, error: deleteErr.message };

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to delete resource." };
  }
}

// 7. Increment Downloads Counter
export async function incrementDownloads(id: string): Promise<{ success: boolean; downloads?: number }> {
  try {
    const supabase = await createClient();
    const { data: current } = await supabase
      .from("placement_resources")
      .select("downloads")
      .eq("id", id)
      .maybeSingle();

    const nextDownloads = (current?.downloads || 0) + 1;

    await supabase
      .from("placement_resources")
      .update({ downloads: nextDownloads })
      .eq("id", id);

    return { success: true, downloads: nextDownloads };
  } catch (err: any) {
    return { success: false };
  }
}
