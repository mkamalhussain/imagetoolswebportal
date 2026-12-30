import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import PDFPageClient from "./PDFPageClient";

export const metadata: Metadata = {
  title: "PDF Tools",
  description:
    "Free online PDF tools: compress, merge, split, encrypt, fill forms, convert text to PDF and extract text. No signup required.",
  keywords: [
    "PDF tools",
    "PDF compressor",
    "PDF merger",
    "PDF splitter",
    "text to PDF",
    "PDF password",
    "PDF form filler",
    "PDF text extractor",
  ],
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "PDF Tools - Free Online PDF Processing & Editing",
    description:
      "Professional PDF tools for processing, editing, and manipulating PDF files. Compression, merging, splitting, and more.",
    type: "website",
    url: "https://freetoolbox.app/pdf",
  },
  twitter: {
    card: "summary",
    title: "PDF Tools - Free Online PDF Processing",
    description: "Professional PDF tools for processing and editing PDF files.",
  },
  alternates: {
    canonical: "https://freetoolbox.app/pdf",
  },
};

export default function PDFPage() {
  return <PDFPageClient />;
}

