"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PlacementResourceRecord, incrementDownloads } from "@/app/actions/placement_resources";
import { UploadResourceModal } from "@/components/resources/UploadResourceModal";
import {
  Search,
  BookOpen,
  Download,
  ExternalLink,
  Sparkles,
  FileText,
  Video,
  Globe,
  Folder,
  Award,
  Calendar,
  User,
  Bookmark,
  ChevronRight,
  Filter,
} from "lucide-react";

interface ResourcesClientContainerProps {
  initialResources: PlacementResourceRecord[];
  initialFeatured: PlacementResourceRecord[];
}

export function ResourcesClientContainer({
  initialResources,
  initialFeatured,
}: ResourcesClientContainerProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedCompany, setSelectedCompany] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "downloads" | "featured">("newest");
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  // Unique categories & companies for dropdown filters
  const categories = Array.from(new Set(initialResources.map((r) => r.category))).filter(Boolean);
  const companies = Array.from(new Set(initialResources.map((r) => r.company_name))).filter(Boolean);

  const handleDownloadClick = async (r: PlacementResourceRecord) => {
    await incrementDownloads(r.id);
    router.refresh();
  };

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Icon Helper per resource type
  const getResourceIcon = (type?: string) => {
    switch (type?.toUpperCase()) {
      case "YOUTUBE":
        return <Video className="w-5 h-5 text-rose-600" />;
      case "LINK":
      case "WEBSITE":
        return <Globe className="w-5 h-5 text-sky-600" />;
      case "ZIP":
        return <Folder className="w-5 h-5 text-purple-600" />;
      default:
        return <FileText className="w-5 h-5 text-[#991b1b]" />;
    }
  };

  // Filter & Sort Logic
  const filteredResources = initialResources
    .filter((r) => {
      // 1. Search Query
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        r.title.toLowerCase().includes(query) ||
        (r.description && r.description.toLowerCase().includes(query)) ||
        (r.company_name && r.company_name.toLowerCase().includes(query)) ||
        r.category.toLowerCase().includes(query) ||
        (r.subject && r.subject.toLowerCase().includes(query));

      // 2. Category
      const matchesCategory = selectedCategory === "all" || r.category === selectedCategory;

      // 3. Company
      const matchesCompany = selectedCompany === "all" || r.company_name === selectedCompany;

      // 4. Difficulty
      const matchesDifficulty = selectedDifficulty === "all" || r.difficulty === selectedDifficulty;

      return matchesSearch && matchesCategory && matchesCompany && matchesDifficulty;
    })
    .sort((a, b) => {
      if (sortBy === "downloads") return b.downloads - a.downloads;
      if (sortBy === "featured") return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  return (
    <div className="space-y-8">
      {/* Top Search, Filters & Controls */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-stone-100">
          <div className="space-y-0.5">
            <h2 className="text-lg font-extrabold text-stone-900 font-serif">
              Central Placement Preparation Repository ({initialResources.length})
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              Verified test papers, aptitude guides, DSA sheets, and OA archives
            </p>
          </div>

          <UploadResourceModal onSuccess={() => router.refresh()} />
        </div>

        {/* Filter Controls Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search Input */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search TCS, Infosys, Aptitude, Core subjects..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-[#faf6ef] border border-stone-200 focus:border-[#991b1b] outline-none font-medium text-stone-900"
            />
          </div>

          {/* Category Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-3 pr-7 py-2.5 rounded-xl text-xs font-semibold bg-stone-50 border border-stone-300 text-stone-700 outline-none cursor-pointer appearance-none truncate"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">
              ▼
            </div>
          </div>

          {/* Company Dropdown */}
          <div className="relative">
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full pl-3 pr-7 py-2.5 rounded-xl text-xs font-semibold bg-stone-50 border border-stone-300 text-stone-700 outline-none cursor-pointer appearance-none truncate"
            >
              <option value="all">All Companies</option>
              {companies.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">
              ▼
            </div>
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full pl-3 pr-7 py-2.5 rounded-xl text-xs font-semibold bg-stone-50 border border-stone-300 text-stone-700 outline-none cursor-pointer appearance-none truncate"
            >
              <option value="newest">Sort: Newest</option>
              <option value="downloads">Sort: Most Downloaded</option>
              <option value="featured">Sort: Featured</option>
            </select>
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">
              ▼
            </div>
          </div>
        </div>
      </div>

      {/* FEATURED SECTION (4 Prominent Cards) */}
      {!searchQuery && selectedCategory === "all" && initialFeatured.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-stone-900 font-serif flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-600" />
            <span>Featured Placement Guides</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {initialFeatured.map((res) => (
              <div
                key={res.id}
                className="p-5 rounded-3xl bg-gradient-to-b from-[#faf6ef] to-white border border-amber-200/80 shadow-md hover:shadow-lg transition-all space-y-3 flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase font-mono px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                      ⭐ {res.category}
                    </span>
                    <span className="text-[11px] font-bold text-stone-500 font-mono">
                      📥 {res.downloads} downloads
                    </span>
                  </div>

                  <Link href={`/placements/resources/${res.id}`} className="block">
                    <h3 className="text-sm font-extrabold text-stone-900 font-serif group-hover:text-[#991b1b] transition leading-snug line-clamp-2">
                      {res.title}
                    </h3>
                  </Link>
                </div>

                <div className="pt-2 border-t border-amber-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#991b1b] truncate">
                    {res.company_name}
                  </span>

                  <a
                    href={res.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleDownloadClick(res)}
                    className="px-3 py-1.5 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-bold transition flex items-center gap-1 shadow-xs shrink-0"
                  >
                    <Download className="w-3 h-3" />
                    <span>Get</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESOURCE GRID FEED */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-stone-900 font-serif">
            {searchQuery || selectedCategory !== "all" || selectedCompany !== "all"
              ? `Filtered Materials (${filteredResources.length})`
              : `All Study Guides & Test Papers (${filteredResources.length})`}
          </h3>
        </div>

        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredResources.map((res) => {
              const formattedDate = new Date(res.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              });
              const isBookmarked = bookmarkedIds.includes(res.id);

              return (
                <div
                  key={res.id}
                  className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-4 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    {/* Header: Icon, Category & Bookmark */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl bg-[#faf6ef] border border-stone-200 flex items-center justify-center shrink-0">
                          {getResourceIcon(res.resource_type)}
                        </div>

                        <div className="space-y-0.5">
                          <span className="text-[10px] font-extrabold uppercase font-mono px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
                            {res.category}
                          </span>
                          <p className="text-[11px] font-bold text-stone-500 font-mono">
                            {res.company_name}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => toggleBookmark(res.id, e)}
                        className={`p-1.5 rounded-xl border transition ${
                          isBookmarked
                            ? "bg-amber-100 text-amber-800 border-amber-300"
                            : "bg-stone-50 text-stone-400 border-stone-200 hover:text-stone-700"
                        }`}
                        title={isBookmarked ? "Bookmarked" : "Bookmark resource"}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Title & Description */}
                    <Link href={`/placements/resources/${res.id}`} className="block space-y-1">
                      <h4 className="text-base font-extrabold text-stone-900 font-serif leading-snug group-hover:text-[#991b1b] transition line-clamp-2">
                        {res.title}
                      </h4>
                      {res.description && (
                        <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed font-medium">
                          {res.description}
                        </p>
                      )}
                    </Link>

                    {/* Meta Bar */}
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-500 font-medium pt-1">
                      <span className="bg-[#faf6ef] px-2 py-0.5 rounded border border-stone-200 flex items-center gap-1">
                        <User className="w-3 h-3 text-stone-400" />
                        <strong className="text-stone-800">{res.uploaded_by_name}</strong>
                      </span>

                      <span className="bg-[#faf6ef] px-2 py-0.5 rounded border border-stone-200">
                        Difficulty: <strong>{res.difficulty}</strong>
                      </span>

                      <span className="bg-[#faf6ef] px-2 py-0.5 rounded border border-stone-200 font-mono">
                        📥 <strong>{res.downloads}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2 text-xs">
                    <Link
                      href={`/placements/resources/${relId(res.id)}`}
                      className="text-stone-500 hover:text-stone-900 font-bold flex items-center gap-1"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={res.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleDownloadClick(res)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold transition flex items-center gap-1.5 shadow-xs"
                    >
                      {res.resource_type === "YouTube" || res.resource_type === "Link" ? (
                        <>
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open Link</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </>
                      )}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center bg-white rounded-3xl border border-dashed border-stone-300 space-y-3">
            <BookOpen className="w-8 h-8 text-stone-400 mx-auto" />
            <div className="space-y-1 max-w-xs mx-auto">
              <p className="font-bold text-stone-900 text-sm">No Placement Resources Found</p>
              <p className="text-xs text-stone-500">
                Be the first to upload study notes, OA question papers, or YouTube playlists!
              </p>
            </div>
            <UploadResourceModal onSuccess={() => router.refresh()} />
          </div>
        )}
      </div>
    </div>
  );
}

function relId(id: string) {
  return id;
}
