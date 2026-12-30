import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import AudioPageClient from "./AudioPageClient";

export const metadata: Metadata = {
  title: "Audio Tools",
  description:
    "Free online audio tools: remove noise, adjust speed and pitch, mix tracks, generate waveforms, edit ID3 tags and transcribe voice memos. No signup required.",
  keywords: [
    "audio tools online",
    "audio processing free",
    "audio editor web",
    "online audio processor",
    "noise cleaner",
    "speed pitch adjuster",
    "multi track mixer",
    "waveform generator",
    "tag editor",
    "voice transcriber",
  ],
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Audio Tools - Free Online Audio Processing & Editing",
    description:
      "Professional audio tools for processing, editing, and enhancing audio files. Noise removal, speed adjustment, format conversion, and more.",
    type: "website",
    url: "https://freetoolbox.app/audio",
  },
  twitter: {
    card: "summary",
    title: "Audio Tools - Free Online Audio Processing",
    description: "Professional audio tools for processing and editing audio files.",
  },
  alternates: {
    canonical: "https://freetoolbox.app/audio",
  },
};

export default function AudioPage() {
  return <AudioPageClient />;
}

