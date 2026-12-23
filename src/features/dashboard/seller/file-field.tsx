"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Art } from "@/components/art/kit";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatSize } from "@/lib/format";
import { messageOf } from "@/lib/forms";
import { cn } from "@/lib/utils";

export const FILE_TYPES = ["ZIP", "PDF", "FIG", "PSD", "AI", "SVG", "PNG", "PPTX", "EPUB"];
const MAX = 100 * 1024 * 1024;

export interface ProductFile {
  name: string;
  type: string;
  size: number;
}

interface FileFieldProps {
  current?: ProductFile;
  error?: string;
  onUploaded: (storageKey: string, type: string) => void;
}

/** A sheet with the file type on it. Without a file it is still empty. */
const Sheet = ({ type }: { type?: string }) => (
  <span aria-hidden className={cn("relative block w-16 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-data-over:-translate-y-2 group-data-over:-rotate-6", !type && "-rotate-3")}>
    <Art box="0 0 64 78" line={3} className="w-full">
      <path d="M4 9q0-6 6-6h30l20 20v46q0 6-6 6H10q-6 0-6-6z" fill="#fffaf0" />
      <path d="M40 3v14q0 6 6 6h14z" fill="#e3d9c6" />
      {type ? <path d="M4 44h56v18H4z" fill="var(--pop)" /> : <path d="M32 62V38m-10 10 10-10 10 10" />}
    </Art>
    {type && <span className="absolute inset-x-0 top-[57%] text-center text-sm leading-[1.35rem] font-extrabold text-char">{type}</span>}
  </span>
);

/** Sends the file straight into private storage. It never gets a public address. */
export function FileField({ current, error, onUploaded }: FileFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState(current);
  const [progress, setProgress] = useState<number | null>(null);
  const [over, setOver] = useState(false);

  const upload = async (chosen: File) => {
    const type = chosen.name.split(".").pop()?.toUpperCase() ?? "";
    if (!FILE_TYPES.includes(type)) return void toast.error(`Choose one of these file types: ${FILE_TYPES.join(", ")}.`);
    if (chosen.size > MAX) return void toast.error("The file is larger than 100 MB.");
    setProgress(0);
    try {
      const { data } = await api<{ data: { pathname: string; uploadToken: string } }>("/uploads/product-file", {
        method: "POST",
        body: { fileName: chosen.name, size: chosen.size },
      });
      const { put } = await import("@vercel/blob/client");
      await put(data.pathname, chosen, {
        access: "private",
        token: data.uploadToken,
        onUploadProgress: ({ percentage }) => setProgress(percentage),
      });
      setFile({ name: chosen.name, type, size: chosen.size });
      onUploaded(data.pathname, type);
    } catch (problem) {
      toast.error(messageOf(problem));
    } finally {
      setProgress(null);
    }
  };

  return (
    <div>
      <input
        ref={input}
        type="file"
        accept={FILE_TYPES.map((type) => `.${type.toLowerCase()}`).join(",")}
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(event) => {
          const chosen = event.target.files?.[0];
          event.target.value = "";
          if (chosen) upload(chosen);
        }}
      />
      <div
        data-over={over ? "" : undefined}
        onDragOver={(event) => (event.preventDefault(), setOver(true))}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          const chosen = event.dataTransfer.files[0];
          if (chosen && progress === null) upload(chosen);
        }}
        className={cn("group flex min-h-32 flex-wrap items-center gap-x-5 gap-y-4 rounded-lg border-[3px] border-dashed p-5 transition-colors", over ? "border-outline bg-[#fff1cf]" : error ? "border-danger bg-[#fffaf0]" : "border-char/35 bg-[#fffaf0]")}
      >
        {progress !== null ? (
          <div role="status" className="w-full">
            <p className="mb-2.5 font-semibold tabular-nums">Uploading, {Math.round(progress)}%</p>
            <div className="h-5 overflow-hidden rounded-full border-[2.5px] border-outline bg-soft">
              <div className="h-full border-r-[2.5px] border-outline bg-pop transition-[width]" style={{ width: `${progress}%` }} />
            </div>
          </div>
        ) : (
          <>
            <Sheet type={file?.type} />
            {file ? (
              <dl className="min-w-40 flex-1">
                <dt className="sr-only">File</dt>
                <dd className="font-semibold break-all">{file.name}</dd>
                <dd className="text-dim">
                  File type: {file.type}, file size: {formatSize(file.size)}
                </dd>
              </dl>
            ) : (
              <div className="min-w-40 flex-1">
                <p className="text-lg font-semibold">Drop your file here</p>
                <p className="text-sm text-dim">{FILE_TYPES.join(", ")}, up to 100 MB</p>
              </div>
            )}
            <Button type="button" variant="outline" onClick={() => input.current?.click()}>
              {file ? "Replace file" : "Choose file"}
            </Button>
          </>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
