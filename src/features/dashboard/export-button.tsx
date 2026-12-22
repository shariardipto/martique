"use client";

import { Download, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";
import type { Page } from "@/lib/types";

/** Text that starts like a formula gets a quote in front, so a spreadsheet can't run it. */
function cellText(value: string | number) {
  if (typeof value === "number") return String(value);
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

interface ExportButtonProps<T> {
  path: string;
  file: string;
  columns: Record<string, (row: T) => string | number>;
}

/** Saves the whole list as a spreadsheet file, not only the page on screen. */
export function ExportButton<T>({ path, file, columns }: ExportButtonProps<T>) {
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    try {
      const rows: T[] = [];
      for (let page = 1, pages = 1; page <= pages && page <= 100; page++) {
        const { data, meta } = await api<Page<T>>(`${path}?limit=48&page=${page}`);
        rows.push(...data);
        pages = meta.totalPages;
      }
      const lines = [Object.keys(columns).map(cellText), ...rows.map((row) => Object.values(columns).map((read) => cellText(read(row))))];
      const url = URL.createObjectURL(new Blob([`\ufeff${lines.map((line) => line.join(",")).join("\r\n")}`], { type: "text/csv" }));
      Object.assign(document.createElement("a"), { href: url, download: `${file}.csv` }).click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      toast.error(messageOf(error));
    } finally {
      setBusy(false);
    }
  };
  return (
    <Button variant="outline" disabled={busy} onClick={save}>
      {busy ? <Loader2 className="animate-spin" /> : <Download />} Export CSV
    </Button>
  );
}
