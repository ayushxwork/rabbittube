"use client";

import { useEffect, useMemo, useState } from "react";
import { VideoCardData, getVideoChannel } from "../types";
import VideoCard from "./VideoCard";

interface HomeVideoGridProps {
  initialVideos: VideoCardData[];
  topics: string[];
}

type SortType = "vouched" | "longest" | "recent";

export default function HomeVideoGrid({ initialVideos, topics }: HomeVideoGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [sortBy, setSortBy] = useState<SortType>("vouched");
  const [visibleCount, setVisibleCount] = useState(24);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(24);
  }, [searchQuery, selectedTopic, sortBy]);

  // Hydrate filters from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const topic = params.get("topic");
    const sort = params.get("sort") as SortType | null;
    if (q) setSearchQuery(q);
    if (topic && (topic === "All" || topics.includes(topic))) setSelectedTopic(topic);
    if (sort && ["vouched", "longest", "recent"].includes(sort)) setSortBy(sort);
  }, [topics]);

  // Sync filters to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (selectedTopic !== "All") params.set("topic", selectedTopic);
    if (sortBy !== "vouched") params.set("sort", sortBy);
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [searchQuery, selectedTopic, sortBy]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = initialVideos.filter((v) => {
      if (selectedTopic !== "All" && v.topic !== selectedTopic) {
        return false;
      }
      if (q) {
        const title = (v.title || "").toLowerCase();
        const channel = getVideoChannel(v).toLowerCase();
        const summary = (v.summary || "").toLowerCase();
        return title.includes(q) || channel.includes(q) || summary.includes(q);
      }
      return true;
    });

    if (sortBy === "longest") {
      return [...list].sort((a, b) => (b.distinct_months || 0) - (a.distinct_months || 0));
    }
    if (sortBy === "recent") {
      return [...list].sort((a, b) => (b.last_linked_year || 0) - (a.last_linked_year || 0));
    }
    return list;
  }, [initialVideos, selectedTopic, searchQuery, sortBy]);

  return (
    <div className="space-y-6">
      {/* Search & Topic Filters */}
      <div className="space-y-4">
        {/* Search Input */}
        <div className="relative max-w-md">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full px-4 py-2 text-sm rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/80 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:bg-white dark:focus:bg-neutral-900 focus:border-neutral-400 dark:focus:border-neutral-600 transition-smooth"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-2 text-xs text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-smooth animate-fade-in"
            >
              Clear
            </button>
          )}
        </div>

        {/* Topic Filter Chips */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <button
            type="button"
            onClick={() => setSelectedTopic("All")}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-smooth active:scale-95 ${
              selectedTopic === "All"
                ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm"
                : "bg-neutral-100/80 dark:bg-neutral-800/70 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/80 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100"
            }`}
          >
            All
          </button>
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedTopic(t)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-smooth active:scale-95 ${
                selectedTopic === t
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm"
                  : "bg-neutral-100/80 dark:bg-neutral-800/70 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/80 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Results & Sort Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400 dark:text-neutral-500">
        <span className="tabular-nums">
          {filteredVideos.length} {filteredVideos.length === 1 ? "video" : "videos"}
        </span>
        <div className="flex items-center gap-1">
          {(
            [
              { id: "vouched", label: "Most vouched" },
              { id: "longest", label: "Longest" },
              { id: "recent", label: "Recent" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSortBy(opt.id)}
              className={`px-2.5 py-1 rounded-full transition-smooth active:scale-95 ${
                sortBy === opt.id
                  ? "bg-neutral-200/80 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 font-medium"
                  : "hover:text-neutral-700 dark:hover:text-neutral-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Video Grid */}
      {filteredVideos.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredVideos.slice(0, visibleCount).map((video) => (
              <VideoCard key={video.video_id} video={video} />
            ))}
          </div>
          {visibleCount < filteredVideos.length && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 24)}
                className="px-5 py-2 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-200/80 dark:hover:bg-neutral-800 transition-smooth active:scale-95"
              >
                Load more
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16 border border-dashed border-neutral-300 dark:border-neutral-700 rounded-lg p-6">
          <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
            No videos found matching your filters.
          </p>
          {(searchQuery || selectedTopic !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedTopic("All");
              }}
              className="mt-3 text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
            >
              Reset filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
