"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { TextAreaField } from "@/components/form/fields";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { showErrors } from "@/lib/forms";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";

const schema = z.object({
  rating: z.number().min(1, "Choose a rating").max(5),
  comment: z.string().trim().min(10, "Write at least 10 characters").max(800, "Use 800 characters or fewer"),
});
const names = ["", "Poor", "Not great", "Fine", "Good", "Excellent"];

interface ReviewDialogProps {
  product: { id: string; name: string };
  review?: Review;
  children: ReactNode;
}

/** Writes a new review, or changes the buyer's own one. */
export function ReviewDialog({ product, review, children }: ReviewDialogProps) {
  const [open, setOpen] = useState(false);
  const queries = useQueryClient();
  const router = useRouter();
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    values: { rating: review?.rating ?? 0, comment: review?.comment ?? "" },
  });
  const { isSubmitting, errors } = form.formState;

  const submit = form.handleSubmit(async (values) => {
    try {
      await (review
        ? api(`/reviews/${review.id}`, { method: "PATCH", body: values })
        : api("/reviews", { method: "POST", body: { productId: product.id, ...values } }));
      toast.success(review ? "Your review is updated" : "Thanks for your review");
      setOpen(false);
      queries.invalidateQueries({ queryKey: ["reviews"] });
      queries.invalidateQueries({ queryKey: ["list"] });
      router.refresh();
    } catch (error) {
      showErrors(form, error);
    }
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-extrabold">{review ? "Edit your review" : "Write a review"}</DialogTitle>
          <DialogDescription>{product.name}</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} noValidate className="grid gap-5">
          <Controller
            control={form.control}
            name="rating"
            render={({ field }) => (
              <fieldset>
                <legend className="mb-2 font-semibold">Your rating</legend>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n} className="cursor-pointer rounded-sm p-0.5 has-focus-visible:outline-2 has-focus-visible:outline-brand">
                      <input type="radio" name="rating" value={n} checked={field.value === n} onChange={() => field.onChange(n)} className="sr-only" />
                      <Star className={cn("size-8 transition-transform hover:scale-110", n <= field.value ? "fill-brand text-brand" : "text-ink/30")} aria-hidden />
                      <span className="sr-only">
                        {n} stars, {names[n]}
                      </span>
                    </label>
                  ))}
                  <span className="ml-2 text-dim">{names[field.value]}</span>
                </div>
                {errors.rating && (
                  <p role="alert" className="mt-1 text-sm font-medium text-danger">
                    {errors.rating.message}
                  </p>
                )}
              </fieldset>
            )}
          />
          <TextAreaField form={form} name="comment" label="Your review" placeholder="What did you use it for, and how did it go?" rows={5} />
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="animate-spin" />}
              {review ? "Save changes" : "Post review"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
