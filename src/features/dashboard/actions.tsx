"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Field } from "@/components/form/fields";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/forms";

interface Request {
  path: string;
  method?: "POST" | "PATCH" | "DELETE";
  body?: unknown;
}

/** Sends a change, says how it went, and refreshes every list and number that may be different now. */
export function useAction(done: string, after?: () => void) {
  const queries = useQueryClient();
  return useMutation({
    mutationFn: ({ path, method = "PATCH", body }: Request) => api<unknown>(path, { method, body }),
    onSuccess: async () => {
      toast.success(done);
      after?.();
      await Promise.all(["list", "stats", "detail", "me", "shop", "reviews"].map((key) => queries.invalidateQueries({ queryKey: [key] })));
    },
    onError: (error) => toast.error(messageOf(error)),
  });
}

interface AskProps {
  trigger: ReactNode;
  title: string;
  text: ReactNode;
  confirm: string;
  done: string;
  danger?: boolean;
  /** Asks for a reason first. The other person will read it. */
  reason?: string;
  request: (reason: string) => Request;
}

/** One dialog for every "are you sure?" and every "tell them why". */
export function Ask({ trigger, title, text, confirm, done, danger, reason: reasonLabel, request }: AskProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [problem, setProblem] = useState<string>();
  const action = useAction(done, () => {
    setOpen(false);
    setReason("");
  });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-groovy text-2xl tracking-normal">{title}</DialogTitle>
          <DialogDescription className="text-base">{text}</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (reasonLabel && reason.trim().length < 10) return setProblem("Write at least 10 characters");
            setProblem(undefined);
            action.mutate(request(reason.trim()));
          }}
        >
          {reasonLabel && (
            <Field id={id} label={reasonLabel} error={problem}>
              <Textarea id={id} value={reason} maxLength={500} aria-invalid={Boolean(problem)} onChange={(event) => setReason(event.target.value)} />
            </Field>
          )}
          <DialogFooter className="mt-5">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Go back
            </Button>
            <Button type="submit" variant={danger ? "destructive" : "default"} disabled={action.isPending}>
              {action.isPending && <Loader2 className="animate-spin" />}
              {confirm}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
