import type { Metadata } from "next";
import { getVideoCards, getActiveTopics } from "../lib/data";
import HomeVideoGrid from "../components/HomeVideoGrid";

export const metadata: Metadata = {
  title: "RabbitTube",
  description: "Videos people keep vouching for.",
};

export default function HomePage() {
  const videos = getVideoCards();
  const topics = getActiveTopics();

  return (
    <div className="space-y-8">
      <HomeVideoGrid initialVideos={videos} topics={topics} />
    </div>
  );
}
