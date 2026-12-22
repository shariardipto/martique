"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowDownToLine, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";

/** Asks for a private link that works for one minute, then opens it straight away. */
export function DownloadButton({ orderId, productId, name, size = "sm" }: { orderId: string; productId: string; name: string; size?: "sm" | "default" }) {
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
  return (
    <Button size={size} disabled={download.isPending} onClick={() => download.mutate()} aria-label={`Download ${name}`}>
      {download.isPending ? <Loader2 className="animate-spin" /> : <ArrowDownToLine />} Download
    </Button>
  );
}
