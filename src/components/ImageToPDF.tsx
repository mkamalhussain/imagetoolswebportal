"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Button from "@/components/Button";

type PageSize = "fit" | "a4" | "letter";
type Orientation = "auto" | "portrait" | "landscape";

interface ImageItem {
  id: string;
  file: File;
  url: string;
  width: number;
  height: number;
}

const MM_TO_PT = 72 / 25.4;

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB"];
  const i = Math.min(sizes.length - 1, Math.floor(Math.log(bytes) / Math.log(k)));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Image failed to load"));
    img.src = url;
  });
}

export default function ImageToPDF() {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [pageSize, setPageSize] = useState<PageSize>("fit");
  const [orientation, setOrientation] = useState<Orientation>("auto");
  const [margin, setMargin] = useState<number>(10);
  const [quality, setQuality] = useState<number>(90);
  const [dragOver, setDragOver] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [pdfUrl, setPdfUrl] = useState("");

  const itemsRef = useRef<ImageItem[]>([]);
  itemsRef.current = items;
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, []);

  useEffect(() => {
    setPdfBlob(null);
  }, [items, pageSize, orientation, margin, quality]);

  useEffect(() => {
    if (!pdfBlob) {
      setPdfUrl("");
      return;
    }
    const url = URL.createObjectURL(pdfBlob);
    setPdfUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [pdfBlob]);

  const addFiles = useCallback(async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    const imageFiles = files.filter((f) => f.type.startsWith("image/"));
    if (imageFiles.length === 0) {
      setError("Please choose image files such as JPG, PNG, WebP, GIF or BMP.");
      return;
    }
    setError("");
    const loaded = await Promise.all(
      imageFiles.map(
        (file) =>
          new Promise<ImageItem | null>((resolve) => {
            const url = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () =>
              resolve({
                id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
                file,
                url,
                width: img.naturalWidth,
                height: img.naturalHeight,
              });
            img.onerror = () => {
              URL.revokeObjectURL(url);
              resolve(null);
            };
            img.src = url;
          }),
      ),
    );
    const valid = loaded.filter((item): item is ImageItem => item !== null);
    if (valid.length < imageFiles.length) {
      setError("Some files could not be read as images and were skipped.");
    }
    if (valid.length > 0) {
      setItems((prev) => [...prev, ...valid]);
    }
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) addFiles(e.target.files);
    e.target.value = "";
  };

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
    },
    [addFiles],
  );

  const moveItem = (index: number, direction: -1 | 1) => {
    setItems((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((item) => item.id !== id);
    });
  };

  const clearAll = () => {
    items.forEach((item) => URL.revokeObjectURL(item.url));
    setItems([]);
    setError("");
  };

  const generatePdf = async () => {
    if (items.length === 0) {
      setError("Add at least one image first.");
      return;
    }
    setIsGenerating(true);
    setError("");
    try {
      const { PDFDocument } = await import("pdf-lib");
      const pdfDoc = await PDFDocument.create();

      for (const item of items) {
        const img = await loadImage(item.url);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, img.naturalWidth);
        canvas.height = Math.max(1, img.naturalHeight);
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas not available");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);

        const jpegBlob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/jpeg", Math.min(1, Math.max(0.3, quality / 100))),
        );
        if (!jpegBlob) throw new Error("Could not encode image");
        const embedded = await pdfDoc.embedJpg(new Uint8Array(await jpegBlob.arrayBuffer()));

        let pageWidth: number;
        let pageHeight: number;
        if (pageSize === "fit") {
          pageWidth = embedded.width;
          pageHeight = embedded.height;
        } else {
          const base = pageSize === "a4" ? [595.28, 841.89] : [612, 792];
          const landscape =
            orientation === "landscape" ||
            (orientation === "auto" && embedded.width > embedded.height);
          pageWidth = landscape ? base[1] : base[0];
          pageHeight = landscape ? base[0] : base[1];
        }

        const page = pdfDoc.addPage([pageWidth, pageHeight]);
        const marginPt = pageSize === "fit" ? 0 : margin * MM_TO_PT;
        const boxWidth = pageWidth - marginPt * 2;
        const boxHeight = pageHeight - marginPt * 2;
        const scale = Math.min(boxWidth / embedded.width, boxHeight / embedded.height);
        const drawWidth = embedded.width * scale;
        const drawHeight = embedded.height * scale;

        page.drawImage(embedded, {
          x: (pageWidth - drawWidth) / 2,
          y: (pageHeight - drawHeight) / 2,
          width: drawWidth,
          height: drawHeight,
        });
      }

      const bytes = await pdfDoc.save();
      setPdfBlob(new Blob([new Uint8Array(bytes)], { type: "application/pdf" }));
    } catch {
      setError("Could not create the PDF. Try fewer or smaller images.");
    } finally {
      setIsGenerating(false);
    }
  };

  const baseName = items[0]?.file.name.replace(/\.[^.]+$/, "") || "images";
  const pdfFileName = `${baseName}${items.length > 1 ? `-and-${items.length - 1}-more` : ""}.pdf`;
  const totalSize = items.reduce((sum, item) => sum + item.file.size, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-orange-50 dark:from-gray-900 dark:via-rose-950/10 dark:to-orange-950/10 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-rose-200 dark:bg-rose-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-200 dark:bg-orange-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Image to PDF Converter
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Turn JPG, PNG, WebP and other images into one PDF document. Drag to reorder pages, pick a page size, and download. Everything happens in your browser — nothing is uploaded.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left column: input + settings */}
          <div className="space-y-6">
            <div
              className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border-2 transition-all duration-300 ${
                dragOver
                  ? "border-rose-500 bg-rose-50 dark:bg-rose-900/20"
                  : "border-dashed border-gray-300 dark:border-gray-700"
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/50 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-rose-600 dark:text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="primary" as="label">
                    Choose Images
                    <input ref={inputRef} type="file" accept="image/*" multiple onChange={onFileChange} className="hidden" />
                  </Button>
                  {items.length > 0 && (
                    <Button variant="secondary" onClick={clearAll}>
                      Clear All
                    </Button>
                  )}
                </div>
                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 font-medium">
                  {items.length > 0
                    ? `${items.length} image${items.length > 1 ? "s" : ""} selected · ${formatBytes(totalSize)}`
                    : "Drop images here or click to browse (JPG, PNG, WebP, GIF, BMP)"}
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 space-y-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white border-b dark:border-gray-700 pb-2">
                PDF Settings
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="page-size" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Page Size
                  </label>
                  <select
                    id="page-size"
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value as PageSize)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-rose-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                  >
                    <option value="fit">Match each image</option>
                    <option value="a4">A4 (210 × 297 mm)</option>
                    <option value="letter">US Letter (8.5 × 11 in)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="orientation" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Orientation
                  </label>
                  <select
                    id="orientation"
                    value={orientation}
                    disabled={pageSize === "fit"}
                    onChange={(e) => setOrientation(e.target.value as Orientation)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-rose-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white disabled:opacity-40"
                  >
                    <option value="auto">Auto (per image)</option>
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>
              </div>

              {pageSize !== "fit" && (
                <div>
                  <label className="flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <span>Margin</span>
                    <span className="font-mono text-rose-600">{margin} mm</span>
                  </label>
                  <input
                    type="range" min={0} max={30} step={1} value={margin}
                    onChange={(e) => setMargin(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-rose-600"
                  />
                </div>
              )}

              <div className="pt-4 border-t dark:border-gray-700">
                <label className="flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <span>Image Quality</span>
                  <span className="font-mono text-rose-600">{quality}%</span>
                </label>
                <input
                  type="range" min={40} max={100} step={1} value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-rose-600"
                />
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Higher quality keeps photos sharper but makes the PDF larger. 90% is a good balance.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: page list + result */}
          <div className="flex flex-col">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 flex-grow flex flex-col min-h-[500px]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Pages {items.length > 0 && <span className="text-gray-400 font-normal">({items.length})</span>}
                </h3>
              </div>

              {items.length === 0 ? (
                <div className="flex-grow flex flex-col items-center justify-center text-gray-400 dark:text-gray-600 bg-gray-50 dark:bg-gray-900 rounded-xl">
                  <svg className="w-20 h-20 mb-4 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="font-bold text-xl">Add images to build your PDF</p>
                  <p className="text-sm mt-1">Each image becomes one page, in the order shown</p>
                </div>
              ) : (
                <div className="flex-grow space-y-3 overflow-auto max-h-[420px] pr-1">
                  {items.map((item, index) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700"
                    >
                      <span className="flex-shrink-0 w-7 h-7 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center">
                        {index + 1}
                      </span>
                      <img
                        src={item.url}
                        alt={`Page ${index + 1}: ${item.file.name}`}
                        className="w-12 h-12 object-cover rounded-md bg-white border border-gray-200 dark:border-gray-700 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                          {item.file.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {item.width} × {item.height} px · {formatBytes(item.file.size)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => moveItem(index, -1)}
                          disabled={index === 0}
                          title="Move up"
                          aria-label={`Move ${item.file.name} up`}
                          className="w-8 h-8 rounded-md text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-30 disabled:hover:bg-transparent"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => moveItem(index, 1)}
                          disabled={index === items.length - 1}
                          title="Move down"
                          aria-label={`Move ${item.file.name} down`}
                          className="w-8 h-8 rounded-md text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-30 disabled:hover:bg-transparent"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          title="Remove"
                          aria-label={`Remove ${item.file.name}`}
                          className="w-8 h-8 rounded-md text-gray-500 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {error && (
                <p className="mt-4 text-sm text-red-600 dark:text-red-400" role="alert">
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-col gap-3">
                <Button
                  variant="primary"
                  className="w-full py-4 shadow-lg"
                  onClick={generatePdf}
                  disabled={items.length === 0 || isGenerating}
                >
                  {isGenerating ? "Creating PDF…" : `Create PDF (${items.length} page${items.length === 1 ? "" : "s"})`}
                </Button>

                {pdfUrl && pdfBlob && (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
                    <p className="text-sm text-emerald-800 dark:text-emerald-200 mb-3">
                      Your PDF is ready — {items.length} page{items.length === 1 ? "" : "s"}, {formatBytes(pdfBlob.size)}.
                    </p>
                    <a
                      href={pdfUrl}
                      download={pdfFileName}
                      className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-base rounded-md font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      Download PDF
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
