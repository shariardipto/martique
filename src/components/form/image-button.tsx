"use client";

import { ImageUp, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";

const MAX = 4 * 1024 * 1024;

/** Says what's wrong with a picture before it's sent, or null when it's fine. */
export function imageProblem(file: File): string | null {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return "Choose a JPG, PNG or WebP image.";
  if (file.size > MAX) return "Choose an image smaller than 4 MB.";
  return null;
}

export async function uploadImage(file: File): Promise<string> {
  const problem = imageProblem(file);
  if (problem) throw new Error(problem);
  const { data } = await api<{ data: { url: string } }>("/uploads/image", { method: "POST", body: file });
  return data.url;
}

interface ImageButtonProps {
  label: string;
  multiple?: boolean;
  disabled?: boolean;
  onUploaded: (url: string, file: File) => void;
}

export function ImageButton({ label, multiple, disabled, onUploaded }: ImageButtonProps) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple={multiple}
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={async (event) => {
          const files = [...(event.target.files ?? [])];
          event.target.value = "";
          setBusy(true);
          for (const file of files) {
            try {
              onUploaded(await uploadImage(file), file);
            } catch (error) {
              toast.error(messageOf(error));
            }
          }
          setBusy(false);
        }}
      />
      <Button type="button" variant="outline" disabled={busy || disabled} onClick={() => input.current?.click()}>
        {busy ? <Loader2 className="animate-spin" /> : <ImageUp />}
        {busy ? "Uploading" : label}
      </Button>
    </>
  );
}
