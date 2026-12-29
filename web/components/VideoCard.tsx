"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VideoCardData, getVideoChannel } from "../types";
import { isWatchLater, toggleWatchLater } from "../lib/storage";

interface VideoCardProps {
  video: VideoCardData;
}

export default function VideoCard({ video }: VideoCardProps) {
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setMounted(true);
    setSaved(isWatchLater(video.video_id));
  }, [video.video_id]);

  const handleToggleWatchLater = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextSaved = toggleWatchLater(video.video_id);
    setSaved(nextSaved);
  };

  const channel = getVideoChannel(video);
  const yearRange =
    typeof video.first_linked_year === "number" &&
    typeof video.last_linked_year === "number"
      ? video.first_linked_year === video.last_linked_year
        ? `${video.first_linked_year}`
        : `${video.first_linked_year}–${video.last_linked_year}`
      : null;

  return (
    <article className="group/card flex flex-col bg-white dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800/70 rounded-xl overflow-hidden hover:border-neutral-300 dark:hover:border-neutral-700 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/[0.04] dark:hover:shadow-black/40 transition-smooth animate-fade-up">
      {/* Thumbnail area */}
      <div className="relative aspect-video w-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
        <Link href={`/v/${video.video_id}`} className="block w-full h-full">
          {!imgError ? (
            <img
              src={`https://i.ytimg.com/vi/${video.video_id}/hqdefault.jpg`}
              alt={video.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.03]"
              loading="lazy"
              onError={() => setImgError(true)}
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth === 120) {
                  setImgError(true);
                }
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 text-neutral-400 dark:text-neutral-500 text-xs font-medium">
              No preview
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-smooth" />
          {/* Topic Tag Badge */}
          {video.topic && (
            <span className="absolute bottom-2.5 left-2.5 backdrop-blur-md bg-black/55 text-white/95 text-[11px] font-medium px-2.5 py-0.5 rounded-full">
              {video.topic}
            </span>
          )}
        </Link>
        {/* Quick Watch Later button (sibling of Link, not nested) */}
        {mounted && (
          <button
            type="button"
            onClick={handleToggleWatchLater}
            title={saved ? "Remove from Watch later" : "Save to Watch later"}
            aria-label={saved ? "Remove from Watch later" : "Save to Watch later"}
            className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-full backdrop-blur-md flex items-center justify-center text-xs transition-smooth active:scale-90 z-10 ${
              saved
                ? "bg-white text-black opacity-100 shadow-sm"
                : "bg-black/55 hover:bg-black/80 text-white opacity-0 group-hover/card:opacity-100"
            }`}
          >
            {saved ? "✓" : "+"}
          </button>
        )}
      </div>

      {/* Info area */}
      <div className="p-4 flex flex-col flex-1 gap-1.5">
        <h3 className="font-medium text-sm leading-snug line-clamp-2 text-neutral-900 dark:text-neutral-100 group-hover/card:text-black dark:group-hover/card:text-white transition-smooth">
          <Link href={`/v/${video.video_id}`}>{video.title}</Link>
        </h3>

        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="truncate">{channel}</span>
          <span className="shrink-0 text-[11px] text-neutral-400 dark:text-neutral-500 tabular-nums">
            {video.distinct_users} {video.distinct_users === 1 ? "vouch" : "vouches"}
            {yearRange ? ` · ${yearRange}` : ""}
          </span>
        </div>

        {video.summary && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
            {video.summary}
          </p>
        )}
      </div>
    </article>
  );
}
