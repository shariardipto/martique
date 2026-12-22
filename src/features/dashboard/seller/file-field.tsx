"use client";

import { FileArchive, FileUp } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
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
  onUploaded: (storageKey: string) => void;
}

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
      onUploaded(data.pathname);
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
        onDragOver={(event) => (event.preventDefault(), setOver(true))}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          const chosen = event.dataTransfer.files[0];
          if (chosen && progress === null) upload(chosen);
        }}
        className={cn("rounded-lg border-2 border-dashed p-5 transition-colors", over ? "border-brand bg-soft" : error ? "border-danger" : "border-ink/25")}
      >
        {progress !== null ? (
          <div role="status">
            <p className="mb-2 font-semibold">Uploading, {Math.round(progress)}%</p>
            <div className="h-2.5 overflow-hidden rounded-full bg-soft">
              <div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${progress}%` }} />
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-4">
            {file ? <FileArchive className="size-8 shrink-0" aria-hidden /> : <FileUp className="size-8 shrink-0" aria-hidden />}
            {file ? (
              <dl className="min-w-0 flex-1">
                <dt className="sr-only">File</dt>
                <dd className="truncate font-semibold">{file.name}</dd>
                <dd className="text-dim">
                  File type: {file.type}, file size: {formatSize(file.size)}
                </dd>
              </dl>
            ) : (
              <div className="min-w-48 flex-1">
                <p className="font-semibold">Drop your file here</p>
                <p className="text-sm text-dim">{FILE_TYPES.join(", ")}, up to 100 MB</p>
              </div>
            )}
            <Button type="button" variant="outline" onClick={() => input.current?.click()}>
              {file ? "Replace file" : "Choose file"}
            </Button>
          </div>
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
