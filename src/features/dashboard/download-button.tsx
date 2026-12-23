"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowDownToLine, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";

interface DownloadButtonProps {
  orderId: string;
  productId: string;
  name: string;
  /** Printed on the front of a box, over its whole width. */
  front?: boolean;
}

/** Asks for a private link that works for one minute, then opens it straight away. */
export function DownloadButton({ orderId, productId, name, front }: DownloadButtonProps) {
  const queries = useQueryClient();
  const download = useMutation({
    mutationFn: () => api<{ data: { url: string } }>(`/downloads/${orderId}/${productId}`, { method: "POST" }),
    onSuccess: ({ data }) => {
      window.location.assign(data.url);
      toast.success(`Downloading ${name}`);
      queries.invalidateQueries({ queryKey: ["downloads"] });
      queries.invalidateQueries({ queryKey: ["stats"] });
    },
    onError: (error) => toast.error(messageOf(error)),
  });
  const words = (
    <>
      {download.isPending ? <Loader2 className="size-4.5 animate-spin" aria-hidden /> : <ArrowDownToLine className="size-4.5" strokeWidth={2.4} aria-hidden />} Download
    </>
  );
  const shared = { type: "button", disabled: download.isPending, onClick: () => download.mutate(), "aria-label": `Download ${name}` } as const;
  if (front) {
    return (
      <button {...shared} className="mt-auto flex h-11 w-full items-center justify-center gap-2 border-t-[3px] border-char bg-pop font-semibold -outline-offset-5 outline-char transition-[filter] hover:brightness-106 focus-visible:outline-3 disabled:opacity-60">
        {words}
      </button>
    );
  }
  return (
    <Button size="sm" {...shared}>
      {words}
    </Button>
  );
}
