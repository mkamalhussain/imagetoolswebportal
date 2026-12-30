export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "cta"; toolSlug: string; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readTime: string;
  keywords: string[];
  intro: string[];
  blocks: BlogBlock[];
  relatedTools: string[];
  relatedGuides: string[];
}

export function formatPostDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-compress-pdf-without-losing-quality",
    title: "How to Compress a PDF Without Losing Quality",
    description:
      "A scanned contract that won't fit through email, an upload portal that rejects your 8MB file — here's how to shrink PDFs by 50-90% without ruining them, and which compression level to pick for each situation.",
    date: "2026-10-14",
    category: "PDF",
    readTime: "8 min read",
    keywords: [
      "compress pdf",
      "reduce pdf size",
      "compress pdf without losing quality",
      "pdf compressor",
      "pdf file too large",
      "reduce pdf file size for email",
    ],
    intro: [
      "A 40-page scanned contract that won't fit through an email gateway. An application portal that rejects your upload because the file is 8MB and the limit is 2MB. Oversized PDFs are one of the most common document problems — and most of the time you can shrink them dramatically without anyone noticing a difference.",
      "This guide explains what actually makes PDF files large, walks through the two methods that work in 2026, and shows exactly which compression level to pick for contracts, scans, and print-ready documents.",
    ],
    blocks: [
      { type: "h2", text: "What actually makes a PDF file large" },
      {
        type: "p",
        text: "A PDF is a container. Text and vector graphics take up almost no space — a text-only, ten-page PDF is usually under 200KB. What bloats files is everything else: images, fonts, and the leftover objects from editing.",
      },
      {
        type: "ul",
        items: [
          "Scanned pages — each page is stored as an image, usually at 300 DPI or more. This is why scanned documents are often 10–50× larger than digital ones",
          "High-resolution photos — images embedded at print quality (2400 × 3000 pixels or more) stay heavy even when you only view them on a screen",
          "Embedded fonts — full font files, sometimes several copies of the same one, can add megabytes by themselves",
          "Metadata and leftovers — revision history, thumbnails, and unused objects accumulate every time a PDF is edited and re-saved",
        ],
      },
      { type: "h2", text: "Method 1: Compress the PDF in your browser (recommended)" },
      {
        type: "p",
        text: "For most documents, a browser-based compressor gives you the best balance: large reductions, a preview before you commit, and nothing to install. Here is the full workflow using our free PDF Compressor.",
      },
      {
        type: "ol",
        items: [
          "Open the PDF Compressor — it works in any modern browser on desktop or mobile",
          "Drag in your file. PDFs up to 100MB are supported; larger files simply take a little more processing time",
          "Pick a compression level. Start with Standard — it typically cuts file size by 50–70% while keeping documents crisp on screen and on most office printers",
          "Check the preview. Before processing, the tool shows the estimated size reduction so you can balance size against quality",
          "Open the advanced options if you need more: image quality, removing unused elements, font optimization, and metadata removal are the biggest wins",
          "Compress and download, then scroll through the result before sending. Pay extra attention to small print and signature lines",
        ],
      },
      {
        type: "tip",
        text: "Everything happens directly in your browser — the file is never uploaded to a server. That matters when you're compressing contracts, medical records, or financial documents.",
      },
      { type: "h2", text: "Method 2: Re-export with \u201cPrint to PDF\u201d" },
      {
        type: "p",
        text: "Any PDF viewer can re-render a document: open the file, choose Print, and pick \u201cSave as PDF\u201d instead of a physical printer. The re-export strips some embedded objects and often shrinks the file.",
      },
      {
        type: "ul",
        items: [
          "Pros — built into every system, no tools needed",
          "Cons — you can lose interactive form fields and bookmarks, and it doesn't help much when the images themselves are heavy",
          "Best for — quick, one-off reductions where losing interactivity doesn't matter",
        ],
      },
      {
        type: "p",
        text: "For documents you'll share more than once — resumes, reports, brochures — the dedicated compressor gives you more control and preserves the document structure.",
      },
      { type: "h2", text: "Which compression level should you pick?" },
      {
        type: "ul",
        items: [
          "Light — only oversized images are optimized. The result is visually lossless, with savings around 10–30%. Use it for print-ready documents and files that must stay pixel-perfect",
          "Standard — images are recompressed and metadata is removed. Expect 50–70% smaller files that still look sharp on screens and typical office printers. This is the right default for most documents",
          "Maximum — the most aggressive setting. Savings reach 70–90%, with quality loss visible when you zoom in. Perfect for previews, email attachments, and anything that just needs to be readable",
        ],
      },
      {
        type: "p",
        text: "Rule of thumb: compress for the destination. If the PDF ends its life on a screen, Maximum is usually fine. If it will be printed professionally or archived long-term, stay on Light.",
      },
      { type: "h2", text: "When compression hurts (and how to avoid it)" },
      {
        type: "ul",
        items: [
          "Print-shop documents — professional printers want 300 DPI images. Use Light, or skip compression entirely",
          "Fine-detail scans — X-rays, architectural drawings, and dense spreadsheets degrade first. Inspect the result at 100% zoom before sending",
          "Already-optimized files — if a file is mostly text or was compressed before, another pass saves little and costs quality",
          "Documents that must stay searchable — keep text layers intact by staying on Light or Standard, and verify you can still select text in the result",
        ],
      },
      { type: "h2", text: "How small should your PDF be?" },
      {
        type: "ul",
        items: [
          "Email attachments — under 10MB is the safe zone (Gmail allows 25MB, but corporate mail servers often cut off at 5–10MB)",
          "Website downloads — under 3–5MB so pages stay fast on mobile connections",
          "Application portals (jobs, visas, universities) — many enforce 1–2MB limits, so Maximum compression is usually required",
          "Archives and legal records — prioritize fidelity over size; use Light",
        ],
      },
      {
        type: "cta",
        toolSlug: "pdf-compressor",
        text: "Compress your first PDF free — no signup, files never leave your browser",
      },
      { type: "h2", text: "Quick troubleshooting" },
      {
        type: "ul",
        items: [
          "The file barely shrank — it was probably mostly text or already compressed. Check whether the bulk is images; if not, there's little to gain",
          "Text looks fuzzy after Maximum — re-run at Standard, which keeps text edges clean while still cutting the size substantially",
          "The compressed file opens slowly — very large page counts take a moment to render in older viewers. Try opening it in your browser instead",
          "A form stopped working — interactive fields can't always survive heavy compression. Compress a copy and keep the original for filling",
        ],
      },
      {
        type: "p",
        text: "Want the complete walkthrough with advanced options explained? Read the full PDF Compressor guide, or jump straight in — the whole process takes under a minute for most documents.",
      },
    ],
    relatedTools: ["pdf-compressor", "pdf-merger", "pdf-splitter"],
    relatedGuides: ["pdf-compressor"],
  },
  {
    slug: "social-media-image-sizes-2026",
    title: "Social Media Image Sizes in 2026: The Complete Cheat Sheet",
    description:
      "Exact image dimensions for Instagram, Facebook, X, LinkedIn, YouTube, Pinterest, and TikTok — plus how to resize any photo correctly in 30 seconds so nothing gets cropped or blurred.",
    date: "2026-10-14",
    category: "Social Media",
    readTime: "9 min read",
    keywords: [
      "social media image sizes",
      "instagram image size",
      "youtube thumbnail size",
      "linkedin banner size",
      "facebook post size",
      "resize image for social media",
    ],
    intro: [
      "Whether you're posting a product photo on Instagram, uploading a YouTube thumbnail, or refreshing a LinkedIn banner, one rule beats every filter and crop tool: create the image at the size the platform expects. Upload the wrong dimensions and the platform will crop, stretch, or compress your image for you — usually badly.",
      "This cheat sheet covers the sizes that matter in 2026, explains aspect ratios in plain language, and shows how to resize any image correctly in about 30 seconds.",
    ],
    blocks: [
      { type: "h2", text: "The 2026 social media image size cheat sheet" },
      {
        type: "ul",
        items: [
          "Instagram — Square post: 1080 × 1080 (1:1)",
          "Instagram — Portrait post: 1080 × 1350 (4:5) — the tallest size that keeps its full height in the feed",
          "Instagram — Stories & Reels: 1080 × 1920 (9:16)",
          "Facebook — Feed post: 1200 × 630 for links, 1080 × 1080 for photo posts",
          "Facebook — Cover photo: 820 × 312",
          "X (Twitter) — In-stream image: 1600 × 900 (16:9)",
          "LinkedIn — Feed image: 1200 × 627",
          "LinkedIn — Profile banner: 1584 × 396",
          "YouTube — Thumbnail: 1280 × 720 (16:9)",
          "YouTube — Channel banner: 2048 × 1152 (keep text and logos inside the central 1235 × 338 safe area)",
          "Pinterest — Standard pin: 1000 × 1500 (2:3)",
          "TikTok — Video cover: 1080 × 1920 (9:16)",
        ],
      },
      { type: "h2", text: "Aspect ratios, explained simply" },
      {
        type: "p",
        text: "An aspect ratio is just width : height. 1:1 is a square, 16:9 is a widescreen rectangle, 9:16 is a phone screen standing upright. Platforms display images in specific ratios — when your upload doesn't match, the platform crops from the edges at best, and stretches the image at worst.",
      },
      {
        type: "p",
        text: "Two habits keep you out of trouble. First, match the platform's ratio when you export. Second, keep important content away from the edges — Stories and Reels cover roughly the top 250 and bottom 340 pixels with interface elements, so center your subject and keep text in the middle band.",
      },
      { type: "h2", text: "DPI doesn't matter for social media (resolution does)" },
      {
        type: "p",
        text: "The classic 72 vs 300 DPI debate is a print-world relic. Screens only care about pixel dimensions: a 1080 × 1080 image is identical on Instagram whether it's tagged 72, 150, or 300 DPI. What genuinely matters is having enough pixels — upload at the native size, and avoid upscaling small images. Enlarging a 600px image to 1080px produces visible blur, and every platform re-compresses your upload anyway, so a correctly sized JPG almost always looks better than a giant one.",
      },
      { type: "h2", text: "How to resize an image in 30 seconds" },
      {
        type: "ol",
        items: [
          "Find your target size in the cheat sheet above",
          "Open the free Image Resizer in your browser",
          "Drag in your photo or graphic — files stay on your device and are never uploaded",
          "Enter the target width and height, or lock the aspect ratio and change just one side",
          "Keep the aspect-ratio lock on for photos and profile pictures to avoid stretching",
          "Download the resized image — as JPG for photos, PNG if you need transparency",
        ],
      },
      {
        type: "tip",
        text: "Working through a content calendar? Export in batches by platform: one 1080 × 1350 version for the Instagram feed, one 1080 × 1920 cut for Stories, and reuse the same width everywhere to stay visually consistent.",
      },
      { type: "h2", text: "Pick the right format too" },
      {
        type: "p",
        text: "Getting the size right gets you past the crop, but the file format decides how your image looks and how heavy it is.",
      },
      {
        type: "ul",
        items: [
          "JPG — best for photos: small files, universal support, no transparency",
          "PNG — best for logos, screenshots, and graphics with text: crisp edges and transparency support, but much larger files",
          "WebP — the modern all-rounder: typically 25–50% smaller than JPG at the same quality, supported by all major browsers and platforms",
        ],
      },
      {
        type: "p",
        text: "If your image is in the wrong format, our Image Format Converter switches between JPG, PNG, and WebP in one click.",
      },
      { type: "h2", text: "The five mistakes that give away an amateur post" },
      {
        type: "ul",
        items: [
          "Uploading a 4000px original — the platform re-compresses it anyway, sometimes softening the result. Pre-size it yourself for full control",
          "Stretching to fit — if your image doesn't match the ratio, crop it. Never let it distort",
          "Text in the danger zones — Stories and Reels overlay buttons on the top and bottom. Keep text centered",
          "Upscaling small images — enlarging beyond the original pixels always shows. Shoot or export large enough to begin with",
          "Forgetting YouTube's banner safe area — you see the full 2048 × 1152 upload in Studio, but phones and TVs crop to the center. Keep your channel name and schedule visible in the middle",
        ],
      },
      {
        type: "cta",
        toolSlug: "image-resizer",
        text: "Resize an image for any platform — free, in your browser",
      },
      {
        type: "cta",
        toolSlug: "image-format-converter",
        text: "Need JPG, PNG, or WebP instead? Convert it in one click",
      },
      {
        type: "p",
        text: "Sizes change slowly but they do change — if a platform redesigns, re-check its help center before a big campaign. For everything else, save this cheat sheet and you'll never upload an 8MB PNG to Instagram again.",
      },
    ],
    relatedTools: ["image-resizer", "image-format-converter", "image-grid-maker"],
    relatedGuides: ["image-resizer"],
  },
  {
    slug: "how-to-remove-background-from-photo",
    title: "How to Remove a Background from a Photo (Free, No Photoshop)",
    description:
      "A clean white product shot, a transparent PNG logo, a portrait with a tidier backdrop — here's how to cut out any subject in your browser in about a minute. No Photoshop, no signup, and your photos never leave your device.",
    date: "2026-12-30",
    category: "Image Editing",
    readTime: "7 min read",
    keywords: [
      "remove background from photo",
      "background remover",
      "transparent png",
      "remove photo background free",
      "change photo background",
      "product photo white background",
    ],
    intro: [
      "A clean cutout is the starting point for a lot of everyday work: a product listing on a white background, a headshot with a tidier backdrop, a logo with transparency for a website, or a thumbnail that layers a person over a new scene. The old way meant Photoshop, a pen tool, and twenty minutes of brushing around hair. With a modern browser tool, it is a one-minute job — as long as the tool gives you manual control for the cases where automatic detection isn't quite right.",
      "This guide walks through removing and replacing a background with our free Background Changer, explains which output format to pick, and covers the edge cases — hair, fur, and similar colors — that trip people up.",
    ],
    blocks: [
      { type: "h2", text: "When you need a cutout (and when you don't)" },
      {
        type: "ul",
        items: [
          "E-commerce product photos — marketplaces expect a pure white or fully transparent background; a cluttered desk shot can get a listing rejected",
          "Profile pictures and headshots — swap a messy room for a plain wall or a neutral office backdrop",
          "Logos and graphics — a transparent PNG drops cleanly onto any page color or dark-mode layout",
          "Design work — cut out a subject to layer it over a new sky, gradient, or scene",
          "Print and merch — isolate an object for a sticker, card, or T-shirt design",
        ],
      },
      {
        type: "p",
        text: "If you only need the background gone behind a single solid color, a PNG with transparency is still the most flexible choice: you can place it on white for a listing today and on a colored banner tomorrow without re-editing.",
      },
      { type: "h2", text: "How automatic background removal works" },
      {
        type: "p",
        text: "The tool inspects your photo and estimates which pixels belong to the subject and which belong to the background. Subjects with clear contrast against a simple background — a product on a table, a person against a wall — are detected almost perfectly. Busy backgrounds, similar colors (a white shirt against a white wall), or fine detail like hair and fur need a nudge from the manual brushes.",
      },
      { type: "h2", text: "Step by step: remove or replace a background" },
      {
        type: "ol",
        items: [
          "Open the Background Changer — it runs entirely in your browser on desktop or mobile",
          "Upload a photo with a visible subject. Clear contrast between subject and background improves detection more than any other single factor",
          "Choose a removal method. Automatic detection handles simple backgrounds in one click; switch to the manual selection tools for complex or busy scenes",
          "Refine the edges. Use the include brush to paint back parts the tool missed and the exclude brush to remove leftover background. Zoom in on hair, fingers, and thin details — a few seconds of brushing here is what separates a convincing cutout from a rough one",
          "Pick the new background: a solid color (white for product listings, brand colors for graphics), a gradient, full transparency, or upload your own replacement image",
          "Preview and download. Export as PNG to keep transparency or as JPG for a smaller file with a solid background",
        ],
      },
      {
        type: "tip",
        text: "Choose PNG whenever the background is transparent or a flat color you might change later. JPG doesn't support transparency — any see-through area gets filled with a solid color — so it's only the right export when the final background is already solid.",
      },
      { type: "h2", text: "PNG or JPG? A 10-second decision" },
      {
        type: "ul",
        items: [
          "PNG — transparency preserved, sharp edges, ideal for logos, product cutouts, stickers, and anything layered onto other designs. Files are larger",
          "JPG — no transparency, but much smaller. Right for portraits and product shots where you already replaced the background with a solid color or a new photo",
        ],
      },
      { type: "h2", text: "Getting clean edges around hair and fur" },
      {
        type: "ul",
        items: [
          "Start with automatic detection, then brush only where it's wrong — over-brushing a good selection makes edges worse",
          "Zoom in before brushing hair; at 100% the stray strands are obvious, at fit-to-screen they aren't",
          "After switching to transparency, check the cutout on both a dark and a light backdrop. Edge halos that vanish on white often show up on dark",
          "If edges are still soft, exporting as JPG over a solid color hides more than transparency does",
        ],
      },
      { type: "h2", text: "Common mistakes (and the quick fix)" },
      {
        type: "ul",
        items: [
          "White shirt on a white wall disappears — the background color is too close to the subject. Brush the shirt back with the include brush, or pick a source photo with better contrast",
          "Leftover background between an arm and the body — zoom in and exclude-brush that gap; it's the most commonly missed spot",
          "The subject looks cut off at the bottom — automatic detection often assumes a waist-up crop. Include-brush the lower body",
          "The cutout looks pixelated — the tool can't add detail that isn't in the original. Upscale the photo first with our Image Upscaler, then remove the background",
        ],
      },
      { type: "h2", text: "Privacy: where your photos go" },
      {
        type: "p",
        text: "Nowhere. Detection, brushing, and compositing all happen in your browser; the image is loaded from your device and the result downloads locally. That makes it safe for client photos, personal portraits, and unreleased product shots you'd rather not upload to an anonymous server.",
      },
      {
        type: "cta",
        toolSlug: "image-background-changer",
        text: "Remove or replace a photo background — free, no signup",
      },
      {
        type: "cta",
        toolSlug: "image-upscaler",
        text: "Working from a small photo? Upscale it before cutting out the subject",
      },
      {
        type: "p",
        text: "For the full walkthrough with every brush setting explained, read the Background Changer guide — or open the tool and try it on a photo you already have.",
      },
    ],
    relatedTools: ["image-background-changer", "image-upscaler", "image-format-converter"],
    relatedGuides: ["image-background-changer"],
  },
  {
    slug: "how-to-extract-audio-from-video",
    title: "How to Extract Audio from a Video (MP3, WAV, or FLAC)",
    description:
      "A phone recording of an interview, a lecture video, a concert clip — here's how to pull the audio out of any video and save it as MP3, AAC, WAV, or FLAC in a couple of minutes. Free, no signup, and your video never leaves your device.",
    date: "2026-12-30",
    category: "Video & Audio",
    readTime: "7 min read",
    keywords: [
      "extract audio from video",
      "video to mp3",
      "video to wav",
      "convert video to audio",
      "audio extractor",
      "convert mp4 to mp3",
    ],
    intro: [
      "Videos are great for capture and terrible for listening on the move. Once the recording exists, the audio inside it is often all you actually need: an interview you want to transcribe, a lecture you'd rather hear on a commute, a song performance from concert footage, or a voice memo stuck inside a screen recording.",
      "The process is simple: feed the video to an audio extractor and it saves the soundtrack as a standalone audio file. This guide shows how to do it with our free Audio Stripper, which output format to choose, and which settings matter for speech versus music.",
    ],
    blocks: [
      { type: "h2", text: "When extracting audio makes sense" },
      {
        type: "ul",
        items: [
          "Interviews and podcasts — you recorded on video but only publish the audio",
          "Lectures and talks — save the soundtrack to listen to later without a video player",
          "Music and performances — pull a song or live take out of concert or rehearsal footage",
          "Archiving — keep a lightweight audio copy of a press conference or meeting recording",
          "Language learning — turn a subtitled video into an audio file for repeated listening",
        ],
      },
      { type: "h2", text: "Which format should you choose?" },
      {
        type: "ul",
        items: [
          "MP3 — the safe default. Plays everywhere, small files, good quality at 192kbps for both speech and music",
          "AAC — the same family of compression as MP3 but slightly more efficient; ideal when the audio will go into a video or Apple device workflow",
          "WAV — uncompressed. Large files, but the right pick if you plan to edit the audio further in another program",
          "FLAC — lossless and compressed. Best when you want perfect quality and still need a manageable file size",
        ],
      },
      {
        type: "tip",
        text: "Extraction copies the audio that's already in the video — it doesn't re-record or improve it. If the original video's sound is quiet or clipping, choose volume normalization, but don't expect a bad recording to become a good one.",
      },
      { type: "h2", text: "Step by step: extract audio from a video" },
      {
        type: "ol",
        items: [
          "Open the Audio Stripper in your browser",
          "Choose a video file — MP4, AVI, MOV, and WebM are supported, including phone recordings",
          "Pick the output format: MP3 at 192kbps suits most music and speech; choose WAV or FLAC when fidelity matters, AAC for Apple-style workflows",
          "Set the sample rate — 44.1kHz is the standard for music, 48kHz for video soundtracks, and lower rates only if you need the smallest file",
          "Select Mono or Stereo. Speech sounds fine in mono at half the size; music should stay stereo",
          "Optionally enable volume normalization, silence removal, or trim points on the timeline",
          "Click \"Extract Audio & Download\" and wait for the progress bar — the audio file downloads automatically when extraction finishes",
        ],
      },
      { type: "h2", text: "Settings for speech vs music" },
      {
        type: "p",
        text: "For interviews, lectures, and podcasts, prioritize clarity and small size:",
      },
      {
        type: "ul",
        items: [
          "Format: MP3 at 192kbps (or 128kbps if the source is just phone-quality speech)",
          "Channels: Mono — the listener isn't missing anything, and the file is about half the size",
          "Normalization: On, if the speaker's volume drifts in and out",
          "Silence removal: Useful for lectures and long recordings with dead air, but skip it for interviews where pauses carry meaning",
        ],
      },
      {
        type: "p",
        text: "For music, concert footage, and anything with stereo effects:",
      },
      {
        type: "ul",
        items: [
          "Format: MP3 at 192kbps or higher for quick sharing; FLAC or WAV if you'll master or edit it",
          "Channels: Stereo — mono collapses the soundstage",
          "Sample rate: 44.1kHz or 48kHz, matching the source where possible",
          "Normalization: Leave off unless the recording is noticeably uneven; it evens out loud and quiet sections by design",
        ],
      },
      { type: "h2", text: "Common questions" },
      {
        type: "ul",
        items: [
          "No audio in the output — the source video may be silent or have its audio on a separate track. Check it plays sound in a normal player first",
          "Audio sounds worse than the video — make sure you picked a high enough bitrate and, for WAV or FLAC, that the source video actually contained uncompressed audio",
          "File is larger than expected — WAV and FLAC are much bigger than MP3. Switch to MP3 unless you need lossless quality",
          "The extracted track starts with white noise — some recordings include room noise at the start. Use trim points to cut it, or enable silence removal to drop quiet leading audio",
        ],
      },
      { type: "h2", text: "Privacy: your file never uploads" },
      {
        type: "p",
        text: "The whole conversion happens on your own device in the browser: the video is never uploaded to a server and nothing is stored online. That matters for confidential interviews, legal recordings, and anything recorded on a phone that you wouldn't want on someone else's machine.",
      },
      {
        type: "cta",
        toolSlug: "audio-stripper",
        text: "Extract the audio from your video — free, in your browser",
      },
      {
        type: "cta",
        toolSlug: "gif-maker",
        text: "Want a short loop instead? Turn a clip into an animated GIF",
      },
      {
        type: "p",
        text: "For a visual walkthrough of each setting, read the Audio Stripper guide. If you also need to trim the source video before extracting, the Short Video Trimmer cuts it down first so you only process the part you need.",
      },
    ],
    relatedTools: ["audio-stripper", "gif-maker", "video-trimmer"],
    relatedGuides: ["audio-stripper"],
  },
  {
    slug: "how-to-convert-video-to-gif",
    title: "How to Convert a Video to GIF (Settings That Keep It Sharp and Small)",
    description:
      "Short looping clips still win for reactions, product demos, and quick how-tos. Here's how to turn any video into an animated GIF with the right frame rate, quality, and aspect ratio — plus how to keep the file size reasonable.",
    date: "2026-12-30",
    category: "Video & Audio",
    readTime: "8 min read",
    keywords: [
      "video to gif",
      "convert video to gif",
      "make gif from video",
      "gif maker",
      "animated gif",
      "reduce gif size",
    ],
    intro: [
      "GIFs are the one animation format that plays literally anywhere a video can't: inside a chat, a forum post, an email, a documentation page, or a slide. They loop automatically, need no player controls, and load instantly — which is why reaction clips, product moments, and short how-to steps keep showing up as GIFs years after everyone declared them dead.",
      "Turning a video into a good GIF is mostly about three decisions: how long the clip is, how many frames per second it keeps, and how big the frame is. This guide walks through converting a video with our free GIF Maker from Video and explains how each setting affects sharpness and file size.",
    ],
    blocks: [
      { type: "h2", text: "What makes a good GIF clip" },
      {
        type: "ul",
        items: [
          "Short — a single moment, usually 2–8 seconds. Loops that feel seamless are even better",
          "Camera steady — shaky handheld footage becomes distracting when it repeats forever",
          "One subject — reactions, a product rotating, a step being performed. Busy scenes turn to mush at GIF quality",
          "Square or vertical crops for social — 1:1 and 9:16 fit feeds and Stories better than widescreen",
        ],
      },
      { type: "h2", text: "Step by step: convert a video to GIF" },
      {
        type: "ol",
        items: [
          "Open the GIF Maker from Video in your browser",
          "Choose a video file — MP4, AVI, MOV, and other common formats up to 500MB are accepted",
          "Set the start and end times to isolate the moment. Keep it under 15 seconds for a manageable file size",
          "Adjust the frame rate from 5 to 30 FPS. Around 15 FPS balances smoothness and size; go higher only for fast motion",
          "Set quality between 50 and 95 percent. Higher looks cleaner and creates a bigger file",
          "Pick a visual style (six presets including Cinematic and Vintage), add an optional text overlay with your choice of font, color, and position, and choose an aspect ratio from 16:9 widescreen to 9:16 vertical",
          "Click \"Preview GIF\" to check a short sample, then \"Generate GIF\" and download the result when processing finishes",
        ],
      },
      {
        type: "tip",
        text: "Keep the segment under 15 seconds, stay near 15 FPS, and use a moderate quality setting when the GIF has to fit a chat or forum limit. Length, frame rate, and quality all multiply together — cutting the clip in half is the single biggest saving.",
      },
      { type: "h2", text: "How the settings change the file size" },
      {
        type: "p",
        text: "GIF has no real compression like video does, so every frame is stored almost in full. That means the file size scales roughly with length × frame rate × frame area × quality:",
      },
      {
        type: "ul",
        items: [
          "Length — doubling the clip roughly doubles the size. The strongest lever you have",
          "Frame rate — 30 FPS instead of 15 FPS can double the size. Most GIFs look fine at 10–15 FPS",
          "Quality — higher quality percentages keep more color detail per frame, increasing size. Text overlays and logos benefit most from higher settings",
          "Aspect ratio and crop — a vertical 9:16 frame is narrower than 16:9, which often produces a smaller file for the same duration",
        ],
      },
      { type: "h2", text: "Frame rate: how low can you go?" },
      {
        type: "ul",
        items: [
          "5–10 FPS — choppy, stylized, almost stop-motion. Fine for slow slideshows and simple loops; too jerky for fast action",
          "10–15 FPS — the sweet spot for reactions and most shareable GIFs. Looks animated, stays small",
          "15–24 FPS — smooth enough for product demos and how-to steps where movement matters",
          "24–30 FPS — only when the source is fast motion like sports or dance, and the file size limit allows it",
        ],
      },
      { type: "h2", text: "Making GIFs that look professional" },
      {
        type: "ul",
        items: [
          "Crop tight — trim away empty background before converting. Smaller frames mean more of your quality budget goes to the subject",
          "Add a text overlay for context — a short caption in the tool's overlay keeps viewers from needing the surrounding post",
          "Use styles deliberately — Cinematic adds contrast and mood; Vintage softens warm tones. Leave it on Normal for product shots where color accuracy matters",
          "Pick the right aspect ratio — Square (1:1) for feeds and chat, Vertical (9:16) for Stories and Reels, 16:9 for websites and docs",
          "Check the loop — preview the clip to make sure the start and end flow together without an awkward jump",
        ],
      },
      { type: "h2", text: "GIF or MP4? Choosing the right format" },
      {
        type: "p",
        text: "Modern video formats are far more efficient than GIF — a 5-second MP4 can be ten times smaller than the same clip as a GIF. Use GIF when it has to loop without controls, autoplay inside an environment that doesn't support video embeds, or behave like an image (forums, chat apps, docs, emails). For everything else — YouTube, social video posts, websites you control — MP4 is usually the better choice. When the clip is too long or the file too big for a GIF, trim it to the key moment first with our Short Video Trimmer.",
      },
      { type: "h2", text: "Privacy: conversion happens in your browser" },
      {
        type: "p",
        text: "The video is read from your device and rendered in memory in the browser — it is never uploaded to a server. Nothing you convert leaves your computer, so it's safe for private recordings, unreleased product footage, or anything you'd rather keep local.",
      },
      {
        type: "cta",
        toolSlug: "gif-maker",
        text: "Turn a video clip into an animated GIF — free, no signup",
      },
      {
        type: "cta",
        toolSlug: "video-trimmer",
        text: "Clip too long? Trim it to the key moment first",
      },
      {
        type: "p",
        text: "For a full walkthrough of styles, overlays, and aspect ratios, read the GIF Maker guide — or try the tool on a short clip you already have.",
      },
    ],
    relatedTools: ["gif-maker", "video-trimmer", "frame-grabber"],
    relatedGuides: ["gif-maker"],
  },
  {
    slug: "how-to-merge-pdf-files",
    title: "How to Merge PDF Files into One Document (Free, No Watermark)",
    description:
      "Applying for a job, filing taxes, submitting a report? Here's how to combine up to 20 PDFs into a single, correctly ordered file right in your browser — no watermark, no signup, and nothing uploaded to a server.",
    date: "2026-12-30",
    category: "PDF",
    readTime: "6 min read",
    keywords: [
      "merge pdf",
      "combine pdf files",
      "join pdf",
      "pdf merger",
      "merge pdf free",
      "combine pdf without watermark",
    ],
    intro: [
      "Documents rarely arrive as one file. A job application means a cover letter, a resume, and a certificate. A tax submission means a form and twelve receipts. A project report means one PDF per team member. Portals usually accept a single upload, so at some point you have to merge them — in the right order, and without a watermark stamped across every page.",
      "This guide shows how to combine PDFs with our free PDF Merger, what to check before merging, and what to do if the combined file ends up too large to email.",
    ],
    blocks: [
      { type: "h2", text: "Common situations where merging helps" },
      {
        type: "ul",
        items: [
          "Job applications — combine cover letter, resume, and references into one file",
          "Combining chapter PDFs — a student assembling study material before printing",
          "Year-end statements — an accountant merging twelve monthly bank statements into one archive",
          "Client or project reports — joining individual status reports into a single weekly file",
          "Rental and legal documents — signed lease pages and addenda together in one contract",
        ],
      },
      { type: "h2", text: "Step by step: combine PDFs in the right order" },
      {
        type: "ol",
        items: [
          "Open the PDF Merger in your browser",
          "Upload your PDF files — up to 20 at once",
          "Arrange the order by dragging and dropping files in the list. The merge follows the exact order shown",
          "Review the page counts and file sizes for each PDF to confirm everything is included and readable",
          "Choose output settings: a compression level and whether to preserve metadata such as titles and authors",
          "Click \"Merge PDFs\", download the combined document, and scroll through to verify the page order",
        ],
      },
      {
        type: "tip",
        text: "Merging happens entirely in your browser — the files are combined locally and never uploaded to a server. That keeps contracts, financial statements, and medical records private throughout the process.",
      },
      { type: "h2", text: "Before you merge: a quick checklist" },
      {
        type: "ul",
        items: [
          "Name your files in the order you want them — 01_cover-letter.pdf, 02_resume.pdf. It makes dragging into order much harder to get wrong",
          "Check for password-protected PDFs. Encrypted files can't always be combined; unlock them first",
          "Watch mixed page orientations — merging portrait and landscape pages is fine, but review the result to make sure nothing rotated unexpectedly",
          "Confirm page sizes match if the document will be printed — mixing Letter and A4 pages creates uneven output",
          "Decide about metadata — keeping it preserves title and author info; stripping it is cleaner when combining files from different sources for a client",
        ],
      },
      { type: "h2", text: "Keeping the merged file small enough to send" },
      {
        type: "p",
        text: "Merging itself barely changes file size — the combined file is roughly the sum of its parts. If the result is too large for an email gateway or an upload portal, compress it after merging:",
      },
      {
        type: "ul",
        items: [
          "Standard compression typically shrinks a merged PDF by 50–70% while keeping it crisp on screen and in office printing",
          "Maximum compression reaches 70–90% and is right for portals with strict limits, at the cost of fine detail when zoomed in",
          "Light compression only optimizes oversized images — use it for documents that will be printed professionally",
        ],
      },
      { type: "h2", text: "Merging, then splitting later" },
      {
        type: "p",
        text: "Sometimes the right move is the reverse: a long combined PDF needs to be broken back into sections — a single chapter to send to a reviewer, pages 3–7 for a form, or even or odd pages for scanning. The PDF Splitter handles that by page ranges and exports each part as its own file or all together in a ZIP.",
      },
      { type: "h2", text: "Common questions" },
      {
        type: "ul",
        items: [
          "Is there a limit on file count? You can merge up to 20 PDFs per session. For more, merge in two batches and then combine the results",
          "Do the files get watermarked? No — the output is a clean merged document with no watermark and no signup required",
          "The pages came out in the wrong order — the list order at merge time is what counts. Drag to reorder and merge again",
          "Can I merge PDFs on a phone? Yes — the tool runs in any modern mobile browser and processes locally on the device",
        ],
      },
      {
        type: "cta",
        toolSlug: "pdf-merger",
        text: "Combine up to 20 PDFs into one — free, no watermark",
      },
      {
        type: "cta",
        toolSlug: "pdf-compressor",
        text: "Merged file too large to email? Compress it in your browser",
      },
      {
        type: "cta",
        toolSlug: "pdf-splitter",
        text: "Need to pull pages back out? Split the PDF by page range",
      },
      {
        type: "p",
        text: "For the complete walkthrough with output settings explained, read the PDF Merger guide — the whole merge takes seconds for typical documents.",
      },
    ],
    relatedTools: ["pdf-merger", "pdf-compressor", "pdf-splitter"],
    relatedGuides: ["pdf-merger"],
  },
];
