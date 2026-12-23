"use client";

import { Loader2, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Quote } from "./summary";

const paper = "relative flex h-14 items-center rounded-lg border-[2.5px] border-dashed border-outline";
/** The round bites out of the sides of the ticket. */
const Bites = () => (
  <>
    <span aria-hidden className="absolute top-1/2 -left-[11px] size-4.5 -translate-y-1/2 rounded-full border-[2.5px] border-outline bg-[#f4e8d0] [clip-path:inset(-3px_-3px_-3px_8px)]" />
    <span aria-hidden className="absolute top-1/2 -right-[11px] size-4.5 -translate-y-1/2 rounded-full border-[2.5px] border-outline bg-[#f4e8d0] [clip-path:inset(-3px_8px_-3px_-3px)]" />
  </>
);

interface CouponProps {
  used: Quote["coupon"];
  busy: boolean;
  error?: string;
  onApply: (code: string) => void;
  onRemove: () => void;
}

/** A coupon is a paper ticket. When it's accepted it turns green and gets a stamp. */
export function Coupon({ used, busy, error, onApply, onRemove }: CouponProps) {
  const [code, setCode] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const next = code.trim().toUpperCase();
        if (next) onApply(next);
      }}
    >
      {used ? (
        <p role="status" className={`${paper} justify-between bg-[#d3e58a] pr-2 pl-5`}>
          <Bites />
          <span className="truncate motion-safe:animate-[stamp_320ms_cubic-bezier(0.3,0.7,0.4,1)]">
            <strong>{used.code}</strong> takes {used.percent}% off
          </span>
          <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove coupon ${used.code}`} onClick={() => (onRemove(), setCode(""))}>
            <X className="size-5" />
          </Button>
        </p>
      ) : (
        <div className={`${paper} bg-[#ffe3a0] pr-2.5 pl-5 focus-within:border-solid focus-within:bg-[#ffecbd]`}>
          <Bites />
          <label htmlFor="coupon" className="sr-only">
            Coupon code
          </label>
          <input
            id="coupon"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Coupon code"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={24}
            aria-invalid={Boolean(error)}
            aria-describedby="coupon-note"
            className="h-full min-w-0 flex-1 bg-transparent text-base font-semibold uppercase outline-none placeholder:font-medium placeholder:text-char/70 placeholder:normal-case"
          />
          <Button type="submit" variant="outline" size="sm" className="shadow-none hover:translate-none hover:bg-[#ffd45e] hover:shadow-none" disabled={!code.trim() || busy}>
            {busy ? <Loader2 className="animate-spin" aria-label="Checking" /> : "Apply"}
          </Button>
        </div>
      )}
      <p id="coupon-note" role="alert" className="text-sm font-medium text-danger not-empty:mt-1.5">
        {error}
      </p>
    </form>
  );
}
