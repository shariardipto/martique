"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { SAND } from "@/components/art/kit";
import { Edge, SideStars } from "@/components/art/scenery";
import { LittleShop, type ShopParts } from "@/components/art/shop";
import { EmptyState } from "@/components/shared/empty-state";
import { container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { huedStyle } from "@/features/products/product-card";
import { api } from "@/lib/api";
import { useUser } from "@/lib/auth/use-user";
import { assetTypes } from "@/lib/catalog";
import { messageOf, showErrors } from "@/lib/forms";
import { dropPlan, emptyPlan, keepPlan, keptPlan, type ShopPlan } from "@/lib/shop-plan";
import { cn } from "@/lib/utils";
import { Clipboard, donePieces, PlanForm, PlanLoading, planSchema, SentPlan, ShopIsOpen, useProfile, type Pieces } from "./seller-application";

/** What the next line of the plan does to the shop. */
const nextUp = (done: Pieces) =>
  !done.name
    ? "Type a name, and the shutter goes up."
    : !done.focus
      ? "Pick what you'll sell, and the window fills up."
      : !done.text
        ? "Write a few words, and Glow comes to the window."
        : !done.link
          ? "Ready! A link to your work puts the lamp on."
          : "That's a shop. Send it, and we'll read it.";

/** The top of the page and the application in one: the shop beside the form is built with every line that is filled in. */
export function ShopBuilder({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queries = useQueryClient();
  const { user, loading } = useUser();
  const profile = useProfile();
  const [again, setAgain] = useState(false);
  const [sent, setSent] = useState(false);
  const form = useForm<ShopPlan>({ resolver: zodResolver(planSchema), defaultValues: emptyPlan, shouldFocusError: false });
  const typed = useWatch({ control: form.control }) as ShopPlan;
  const { isDirty } = form.formState;
  const [late, setLate] = useState(false);

  // Only the browser knows what was typed before, so it comes in after the first paint.
  useEffect(() => form.reset(keptPlan()), [form]);
  useEffect(() => {
    if (isDirty) keepPlan(typed);
  }, [isDirty, typed]);

  // Whoever comes back from the register page wants the plan. The browser looks for it before it is there, and then stays at the top.
  useEffect(() => {
    if (window.location.hash === "#plan" && window.scrollY < 10) document.getElementById("plan")!.scrollIntoView({ behavior: "instant" });
  }, []);

  // When it takes long to find out who is there, the empty plan is better than nothing.
  useEffect(() => {
    const wait = setTimeout(() => setLate(true), 4000);
    return () => clearTimeout(wait);
  }, []);
  const unsure = !late && (loading || Boolean(user && profile.isPending));

  const me = profile.data;
  const application = me?.application;
  const waiting = application && application.status !== "approved" && !(application.status === "rejected" && again) ? application : null;
  const open = me?.role === "seller";
  const plan: ShopPlan = waiting ? { ...emptyPlan, ...waiting } : typed;
  const done = donePieces(plan);
  const type = assetTypes.find((one) => one.name === plan.focus);
  const name = (open ? me.store?.name : plan.storeName.trim()) || "Your shop";
  const parts: ShopParts = open
    ? { shutter: true, goods: assetTypes.find((one) => one.name === application?.focus)?.object ?? "browser", keeper: true, lamp: true, door: "open" }
    : { shutter: done.name || done.focus || done.text, goods: type?.object ?? null, keeper: done.text, lamp: done.link, door: waiting?.status === "pending" ? "soon" : "closed" };

  const send = form.handleSubmit(async (values) => {
    if (!user) {
      keepPlan(values);
      router.push(`/register?next=${encodeURIComponent("/become-a-seller#plan")}`);
      return;
    }
    try {
      await api("/me/seller-application", { method: "POST", body: values });
      dropPlan();
      setAgain(false);
      setSent(true);
      await queries.invalidateQueries({ queryKey: ["me"] });
      toast.success("Your plan is on its way", { description: "We'll read it, usually within two working days." });
    } catch (error) {
      showErrors(form, error);
    }
  }, (errors) => form.setFocus((["storeName", "focus", "storeDescription", "portfolioUrl"] as const).find((name) => errors[name])!));

  const caption = unsure ? "" : open ? "Open for business." : waiting ? (waiting.status === "pending" ? "The sign says Soon. We're reading your plan." : "Almost there. One more try.") : me?.role === "admin" ? "" : nextUp(done);

  return (
    <section style={type && huedStyle(type.hue)} className="hued relative overflow-x-clip">
      <div className={cn(container, "grid gap-x-12 lg:grid-cols-[1.08fr_1fr] xl:gap-x-16")}>
        {/* The night: behind the title and the shop on phones, behind the title on computers. */}
        <div aria-hidden style={{ backgroundImage: `linear-gradient(to top, ${SAND} 3px, transparent 3px)` }} className="night relative col-span-full row-[1/3] mx-[calc(50%-50vw)] overflow-hidden bg-stage lg:row-[1]">
          <SideStars />
          <Edge under={SAND} className="absolute inset-x-0 -bottom-px sm:h-28 lg:h-[8vw]" />
        </div>
        <div className="night relative col-start-1 row-[1] [background:none] pt-10 max-lg:text-center sm:pt-16 lg:pt-20 lg:pb-[calc(8vw+2.5rem)]">{children}</div>
        <div className="relative col-start-1 row-[2] mt-6 lg:col-start-2 lg:row-[1/3] lg:mt-10">
          <div className="mx-auto w-[min(100%,20rem)] sm:w-104 lg:sticky lg:top-22 lg:mr-0 lg:w-[min(100%,calc(100svh-11rem))]">
            <LittleShop name={name} parts={parts} className="w-full motion-safe:animate-[hover-air_9s_ease-in-out_infinite]" />
            <p
              aria-hidden
              className={cn(
                "relative z-10 mx-auto -mt-1 flex min-h-11 w-fit max-w-64 items-center rounded-full border-[2.5px] border-outline bg-[#fffaf0] px-4 py-2 sm:px-5 text-center text-[0.95rem] leading-tight font-semibold text-balance transition-opacity sm:max-w-full sm:text-lg sm:leading-tight",
                !caption && "opacity-0",
              )}
            >
              {caption || "…"}
            </p>
          </div>
        </div>
        <div id="plan" className="col-start-1 row-[3] min-w-0 scroll-mt-28 pt-14 pb-14 sm:pt-18 lg:row-[2] lg:pt-12 lg:pb-24">
          <Clipboard>
            {unsure ? (
              <PlanLoading />
            ) : profile.isError ? (
              <EmptyState title="We couldn't load your plan" text={messageOf(profile.error)}>
                <Button variant="outline" onClick={() => profile.refetch()}>
                  Try again
                </Button>
              </EmptyState>
            ) : open ? (
              <ShopIsOpen store={me.store} />
            ) : me?.role === "admin" ? (
              <p className="text-lg">Admin accounts can&apos;t open a shop. Use a separate account to sell.</p>
            ) : waiting ? (
              <SentPlan
                application={waiting}
                fresh={sent}
                checking={profile.isFetching}
                onCheck={() => profile.refetch()}
                onChange={() => {
                  form.reset({
                    storeName: waiting.storeName,
                    focus: assetTypes.some(({ name }) => name === waiting.focus) ? waiting.focus : "",
                    portfolioUrl: waiting.portfolioUrl ?? "",
                    storeDescription: waiting.storeDescription,
                  });
                  setAgain(true);
                }}
              />
            ) : (
              <PlanForm form={form} plan={typed} done={done} guest={!user} shop={<LittleShop name={name} parts={parts} />} onSend={send} />
            )}
          </Clipboard>
        </div>
      </div>
    </section>
  );
}
