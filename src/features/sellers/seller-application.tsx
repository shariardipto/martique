"use client";

import { useQuery } from "@tanstack/react-query";
import { Check, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import type { UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { ProductArt } from "@/components/art/objects";
import { Clip } from "@/components/art/seller";
import { errorOf, TextAreaField, TextField } from "@/components/form/fields";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { huedStyle } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { assetTypes } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { MAX_SHOP_NAME, type ShopPlan } from "@/lib/shop-plan";
import type { Profile } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The API has the same rules. */
export const planSchema = z.object({
  storeName: z.string().trim().min(3, "Use at least 3 characters").max(MAX_SHOP_NAME, `Use ${MAX_SHOP_NAME} characters or fewer`),
  focus: z.string({ error: "Choose what you'll sell" }).min(1, "Choose what you'll sell"),
  portfolioUrl: z.union([z.literal(""), z.url("Enter a full link, starting with https://").startsWith("https://", "The link must start with https://")]),
  storeDescription: z.string().trim().min(30, "Use at least 30 characters").max(600, "Use 600 characters or fewer"),
});

/** Which parts of the plan are good enough to send. */
export const donePieces = (plan: ShopPlan) => {
  const { storeName, focus, portfolioUrl, storeDescription } = planSchema.shape;
  return {
    name: storeName.safeParse(plan.storeName).success,
    focus: focus.safeParse(plan.focus).success,
    text: storeDescription.safeParse(plan.storeDescription).success,
    link: Boolean(plan.portfolioUrl) && portfolioUrl.safeParse(plan.portfolioUrl).success,
  };
};
export type Pieces = ReturnType<typeof donePieces>;

export function useProfile() {
  const { user } = useUser();
  return useQuery({
    queryKey: ["me", user?.id],
    enabled: Boolean(user),
    queryFn: () => api<{ data: Profile }>("/me").then(({ data }) => data),
  });
}

/** A wooden board with a sheet of paper under its clip. */
export const Clipboard = ({ children }: { children: ReactNode }) => (
  <div className="sticker relative rounded-[1.7rem] bg-linear-to-br from-[#f2cd97] to-[#dda566] px-2.5 pt-8 pb-2.5 sm:px-4 sm:pt-11 sm:pb-4">
    <Clip className="absolute -top-5 left-1/2 z-10 w-28 -translate-x-1/2 sm:-top-7 sm:w-40" />
    <div className="rounded-2xl border-[2.5px] border-outline bg-[#fffdf6] px-4 pt-9 pb-6 sm:px-9 sm:pt-12 sm:pb-9">{children}</div>
  </div>
);

const Heading = ({ children, aside }: { children: ReactNode; aside?: ReactNode }) => (
  <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:mb-9">
    <h2 className="font-groovy text-[clamp(1.7rem,8vw,2.2rem)] leading-none tracking-normal sm:text-5xl lg:text-4xl xl:text-5xl">{children}</h2>
    {aside}
  </div>
);

/** While we find out who is there. The sheet already has its size, so nothing jumps. */
export const PlanLoading = () => (
  <div role="status" aria-label="Loading your plan">
    <Heading>Your shop plan</Heading>
    <div className="grid gap-9 pb-2">
      {["h-11", "h-60 sm:h-56", "h-32", "h-11"].map((size, i) => (
        <div key={i} className="grid gap-3">
          <Skeleton className="h-6 w-44" />
          <Skeleton className={cn("rounded-lg", size)} />
        </div>
      ))}
    </div>
  </div>
);

/** One line of the plan. Its number becomes a tick. */
const Step = ({ number, done, children }: { number: number; done: boolean; children: ReactNode }) => (
  <li className="relative sm:pl-15 sm:not-last:before:absolute sm:not-last:before:top-10 sm:not-last:before:-bottom-8 sm:not-last:before:left-[1.1875rem] sm:not-last:before:border-l-[3px] sm:not-last:before:border-dotted sm:not-last:before:border-char/35">
    <span
      aria-hidden
      className={cn(
        "absolute top-0 left-0 grid size-9 place-items-center rounded-full border-[2.5px] border-outline font-groovy text-lg transition-colors duration-300 sm:size-10 sm:text-xl",
        done ? "bg-pop" : "bg-[#fffaf0]",
      )}
    >
      {done ? <Check className="size-5 animate-in stroke-[3.5] zoom-in-50" /> : number}
    </span>
    {children}
  </li>
);

/** The labels are the titles of the lines. */
const LINE = "[&>label]:min-h-9 [&>label]:text-lg [&>label]:font-bold max-sm:[&>label]:flex-wrap max-sm:[&>label]:content-center max-sm:[&>label]:gap-y-0 max-sm:[&>label]:pl-12 [&>label>span]:text-sm sm:[&>label>span]:text-base sm:[&>label]:min-h-10 sm:[&>label]:text-xl";

interface PlanFormProps {
  form: UseFormReturn<ShopPlan>;
  plan: ShopPlan;
  done: Pieces;
  guest: boolean;
  /** The shop once more, for phones: up there it is long out of sight. */
  shop: ReactNode;
  onSend: () => void;
}

export function PlanForm({ form, plan, done, guest, shop, onSend }: PlanFormProps) {
  const { isSubmitting } = form.formState;
  const missing = errorOf(form, "focus");
  const ready = [done.name, done.focus, done.text].filter(Boolean).length;
  const length = plan.storeDescription.trim().length;
  return (
    <form noValidate onSubmit={onSend}>
      <Heading
        aside={
          <p className={cn("rounded-full border-[2.5px] border-outline px-3.5 py-1 text-sm font-bold transition-colors", ready === 3 ? "bg-pop" : "bg-soft")}>
            {ready === 3 ? "Ready to send" : `${ready} of 3 done`}
          </p>
        }
      >
        Your shop plan
      </Heading>
      <ol className="grid gap-8">
        <Step number={1} done={done.name}>
          <TextField
            form={form}
            name="storeName"
            label="Name your shop"
            placeholder="Paper Moon Studio"
            hint="Buyers see it on everything you sell."
            maxLength={MAX_SHOP_NAME}
            autoComplete="off"
            spellCheck={false}
            className={LINE}
          />
        </Step>
        <Step number={2} done={done.focus}>
          <fieldset aria-describedby={missing ? "focus-note" : undefined} className="@container">
            <legend className="flex min-h-9 items-center text-lg font-bold max-sm:pl-12 sm:min-h-10 sm:text-xl">What will you sell most?</legend>
            {/* On a narrow sheet the picture is beside the word, on the narrowest and the widest above it. */}
            <div className="mt-2 grid grid-cols-2 gap-2 @min-[25rem]:grid-cols-12 @min-[25rem]:gap-2.5">
              {assetTypes.map(({ slug, name, hue, object }, i) => (
                <label
                  key={slug}
                  style={huedStyle(hue)}
                  className={cn(
                    "hued group/type relative flex cursor-pointer items-center gap-1.5 rounded-lg border-[2.5px] border-outline bg-[#fffaf0] p-1.5 text-[clamp(0.8rem,4.4cqw,0.9rem)] leading-tight font-semibold tracking-tight transition-colors select-none hover:bg-[oklch(0.95_0.04_var(--h))] has-checked:bg-[oklch(0.86_0.11_var(--h))] has-focus-visible:ring-3 has-focus-visible:ring-ring/50 @max-[17.5rem]:flex-col @max-[17.5rem]:justify-end @max-[17.5rem]:pt-2.5 @max-[17.5rem]:text-center @min-[25rem]:flex-col @min-[25rem]:justify-end @min-[25rem]:rounded-xl @min-[25rem]:pt-3 @min-[25rem]:pb-2.5 @min-[25rem]:text-center @min-[25rem]:text-[0.9rem] @min-[25rem]:tracking-normal",
                    i === assetTypes.length - 1 && "col-span-2 justify-center",
                    i < 4 ? "@min-[25rem]:col-span-3" : "@min-[25rem]:col-span-4",
                  )}
                >
                  <input type="radio" value={name} {...form.register("focus")} className="absolute inset-0 cursor-pointer opacity-0" />
                  <ProductArt kind={object} line={5} className="w-[13cqw] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover/type:-rotate-4 group-has-checked/type:scale-112 @max-[17.5rem]:w-14 @min-[25rem]:w-19" />
                  {name}
                </label>
              ))}
            </div>
            {missing && (
              <p id="focus-note" role="alert" className="mt-2 text-sm font-medium text-danger">
                {missing}
              </p>
            )}
          </fieldset>
        </Step>
        <Step number={3} done={done.text}>
          <TextAreaField
            form={form}
            name="storeDescription"
            label="Tell us about it"
            rows={4}
            maxLength={600}
            placeholder="Who you are, what you make and who it's for"
            hint={length < 30 ? `At least 30 characters. ${length ? `${30 - length} to go.` : "It goes on your shop's page."}` : `${length} of 600 characters`}
            className={LINE}
          />
        </Step>
        <Step number={4} done={done.link}>
          <TextField
            form={form}
            name="portfolioUrl"
            label="Show your work"
            type="url"
            inputMode="url"
            optional
            placeholder="https://"
            hint="We can say yes faster when there's something to look at."
            className={LINE}
          />
        </Step>
      </ol>
      <div className="mt-9 border-t-[3px] border-dotted border-char/35 pt-6">
        <div className="mx-auto mb-5 w-56 sm:w-72 lg:hidden">{shop}</div>
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full px-3 text-[clamp(0.9rem,4.4vw,1.125rem)] sm:h-14">
          {isSubmitting ? <Loader2 className="animate-spin" /> : <Send aria-hidden />} {guest ? "Save and register" : "Send my plan"}
        </Button>
        <p className="mt-4 text-center text-[0.95rem] text-balance text-dim">
          {guest ? (
            <>
              You need an account to send it. What you wrote stays here.{" "}
              <Link href={`/login?next=${encodeURIComponent("/become-a-seller#plan")}`} className="font-semibold whitespace-nowrap text-ink underline underline-offset-4">
                I already have one
              </Link>
            </>
          ) : (
            "A person reads it, usually within two working days."
          )}
        </p>
      </div>
    </form>
  );
}

/** A rubber stamp on the sheet. */
const Rubber = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn("inline-block -rotate-6 animate-[stamp_420ms_cubic-bezier(0.3,1.4,0.5,1)_both] rounded-xl border-4 px-4 py-1.5 font-groovy text-2xl sm:text-3xl", className)}>{children}</span>
);

interface SentPlanProps {
  application: NonNullable<Profile["application"]>;
  /** Just now, so the title gets the focus. */
  fresh: boolean;
  checking: boolean;
  onCheck: () => void;
  onChange: () => void;
}

/** The plan is with us, or it came back. */
export function SentPlan({ application, fresh, checking, onCheck, onChange }: SentPlanProps) {
  const title = useRef<HTMLHeadingElement>(null);
  const back = application.status === "rejected";
  useEffect(() => {
    if (!fresh) return;
    title.current!.focus({ preventScroll: true });
    document.getElementById("plan")!.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [fresh]);
  return (
    <div>
      <Rubber className={back ? "border-danger text-danger" : "border-[#5a57ab] text-[#5a57ab]"}>{back ? "Not yet" : "Sent"}</Rubber>
      <h2 ref={title} tabIndex={-1} className="mt-6 font-groovy text-3xl leading-tight tracking-normal break-words outline-none sm:text-5xl sm:leading-none">
        {back ? "Your plan came back" : "We're reading your plan"}
      </h2>
      {back ? (
        <div className="mt-5 rounded-2xl border-[2.5px] border-dashed border-char/45 bg-[#ffefc4] px-5 py-4">
          <p className="font-bold">Why it wasn&apos;t approved</p>
          <p className="mt-0.5 break-words">{application.reason}</p>
        </div>
      ) : (
        <p className="mt-4 text-lg">A person looks at it, usually within two working days. Until then you can keep shopping.</p>
      )}
      <dl className="mt-7 grid gap-4 border-y-[3px] border-dotted border-char/35 py-6">
        {[
          ["Shop", application.storeName],
          ["Sells", application.focus],
          ["About", application.storeDescription],
          ["Work", application.portfolioUrl],
          ["Sent", formatDate(application.submittedAt)],
        ]
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label} className="grid grid-cols-[4.5rem_1fr] gap-3">
              <dt className="text-dim">{label}</dt>
              <dd className="font-medium break-words">{value}</dd>
            </div>
          ))}
      </dl>
      <div className="mt-7 flex flex-wrap gap-4">
        {back ? (
          <Button size="lg" onClick={onChange}>
            Change it and send again
          </Button>
        ) : (
          <>
            <Button size="lg" disabled={checking} onClick={onCheck}>
              {checking && <Loader2 className="animate-spin" />} Any news?
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/explore">Explore products</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

/** For people who already have a shop. */
export const ShopIsOpen = ({ store }: { store: Profile["store"] }) => (
  <div>
    <Rubber className="border-success text-success">Open</Rubber>
    <h2 className="mt-6 font-groovy text-3xl leading-tight tracking-normal break-words sm:text-5xl sm:leading-none">Your shop is open</h2>
    <p className="mt-4 text-lg">Put something new on the shelves, or see how it&apos;s going.</p>
    <div className="mt-7 flex flex-wrap gap-4">
      <Button asChild size="lg">
        <Link href="/dashboard/seller/products/add">Add a product</Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/dashboard/seller">Seller dashboard</Link>
      </Button>
      {store && (
        <Button asChild size="lg" variant="outline">
          <Link href={`/sellers/${store.slug}`}>See my shop</Link>
        </Button>
      )}
    </div>
  </div>
);
