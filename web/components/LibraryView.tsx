"use client";

import { useEffect, useState } from "react";
import { VideoCardData } from "../types";
import { clearHistory, getHistoryIds, getLikedIds, getWatchLaterIds } from "../lib/storage";
import VideoCard from "./VideoCard";

interface LibraryViewProps {
  allVideos: VideoCardData[];
}

type TabType = "liked" | "watch_later" | "history";

export default function LibraryView({ allVideos }: LibraryViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>("liked");
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [watchLaterIds, setWatchLaterIds] = useState<string[]>([]);
  const [historyIds, setHistoryIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLikedIds(getLikedIds());
    setWatchLaterIds(getWatchLaterIds());
    setHistoryIds(getHistoryIds());
  }, []);

  const handleClearHistory = () => {
    clearHistory();
    setHistoryIds([]);
  };

  const videoMap = new Map(allVideos.map((v) => [v.video_id, v]));

  // Get ordered videos for current tab
  const getTabVideos = (ids: string[]): VideoCardData[] => {
    const list: VideoCardData[] = [];
    for (const id of ids) {
      const v = videoMap.get(id);
      if (v) list.push(v);
    }
    return list;
  };

  const currentList =
    activeTab === "liked"
      ? getTabVideos(likedIds)
      : activeTab === "watch_later"
      ? getTabVideos(watchLaterIds)
      : getTabVideos(historyIds);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Pill Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 bg-neutral-100/80 dark:bg-neutral-900/80 p-1 rounded-full border border-neutral-200/60 dark:border-neutral-800/60">
          {(
            [
              { id: "liked", label: "Liked", count: likedIds.length },
              { id: "watch_later", label: "Watch later", count: watchLaterIds.length },
              { id: "history", label: "History", count: historyIds.length },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-smooth active:scale-95 ${
                  active
                    ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-sm"
                    : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200"
                }`}
              >
                {tab.label}
                {mounted && (
                  <span className="ml-1.5 text-[11px] text-neutral-400 dark:text-neutral-500 tabular-nums">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {mounted && (likedIds.length > 0 || watchLaterIds.length > 0 || historyIds.length > 0) && (
            <button
              type="button"
              onClick={() => {
                const payload = {
                  exportedAt: new Date().toISOString(),
                  liked: likedIds,
                  watchLater: watchLaterIds,
                  history: historyIds,
                };
                const blob = new Blob([JSON.stringify(payload, null, 2)], {
                  type: "application/json",
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "rabbittube-library.json";
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="text-xs text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-smooth px-2 py-1"
            >
              Export
            </button>
          )}
          {activeTab === "history" && mounted && historyIds.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="text-xs text-neutral-400 hover:text-red-500 dark:hover:text-red-400 transition-smooth px-2 py-1"
            >
              Clear history
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {!mounted ? (
        <div className="text-center py-20 text-xs text-neutral-400 animate-pulse">
          Loading...
        </div>
      ) : currentList.length > 0 ? (
        <div
          key={activeTab}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 animate-fade-up"
        >
          {currentList.map((video) => (
            <VideoCard key={video.video_id} video={video} />
          ))}
        </div>
      ) : (
        <div
          key={`${activeTab}-empty`}
          className="text-center py-20 border border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 space-y-3 animate-fade-in"
        >
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {activeTab === "liked" && "No liked videos yet."}
            {activeTab === "watch_later" && "Nothing saved for later."}
            {activeTab === "history" && "No watch history yet."}
          </p>
          <a
            href="/"
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-85 transition-smooth active:scale-95"
          >
            Explore videos
          </a>
        </div>
      )}
    </div>
  );
}
