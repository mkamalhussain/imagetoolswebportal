import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import VideoPageClient from "./VideoPageClient";

export const metadata: Metadata = {
  title: "Video Tools",
  description:
    "Free online video tools: trim clips, join videos, make GIFs, change playback speed, burn subtitles, grab frames and extract audio. No signup required.",
  keywords: [
    "video tools online",
    "video processing free",
    "video editor web",
    "video trimmer",
    "clip joiner",
    "gif maker",
    "subtitle burner",
    "frame grabber",
    "audio stripper",
  ],
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Video Tools - Free Online Video Processing & Editing",
    description:
      "Professional video tools for processing, editing, and enhancing video files. Trimming, GIF creation, subtitles, and more.",
    type: "website",
    url: "https://freetoolbox.app/video",
  },
  twitter: {
    card: "summary",
    title: "Video Tools - Free Online Video Processing",
    description: "Professional video tools for processing and editing video files.",
  },
  alternates: {
    canonical: "https://freetoolbox.app/video",
  },
};

export default function VideoPage() {
  return <VideoPageClient />;
}

