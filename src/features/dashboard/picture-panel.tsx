"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { ImageButton } from "@/components/form/image-button";
import { initialsOf } from "@/components/layout/user-avatar";
import { authClient } from "@/lib/auth/client";
import { avatars, avatarUrl, photoOf } from "@/lib/avatars";
import { messageOf } from "@/lib/forms";
import type { Profile } from "@/lib/types";
import { Panel } from "./parts";

/** Somebody who tries a few avatars only saves the last one. */
const PAUSE = 400;

/** One picture to choose. */
const Choice = ({ group, label, chosen, onChoose, children }: { group: string; label: string; chosen: boolean; onChoose: () => void; children: ReactNode }) => (
  <label title={label} className="group/pick relative block aspect-square cursor-pointer">
    <input type="radio" name={group} aria-label={label} checked={chosen} onChange={onChoose} className="peer sr-only" />
    <span className="relative block size-full overflow-hidden rounded-full border-[3px] border-outline transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.3,1.7,0.5,1)] group-hover/pick:-translate-y-1 group-hover/pick:-rotate-6 group-active/pick:scale-95 peer-checked:shadow-[0_0_0_4px_var(--pop),0_0_0_6.5px_var(--outline)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-brand">
      {children}
    </span>
    <Check aria-hidden strokeWidth={4} className="absolute -right-1.5 -bottom-1.5 size-7 scale-0 rounded-full border-[2.5px] border-outline bg-pop p-1 text-char transition-transform duration-300 ease-[cubic-bezier(0.3,1.9,0.5,1)] peer-checked:scale-100" />
  </label>
);

/** The picture of an account: one of our avatars, a photo, or only initials. Each choice is saved by itself, and the member card shows it at once. */
export function PicturePanel({ profile }: { profile: Profile }) {
  const queries = useQueryClient();
  const group = useId();
  const later = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Stays here to go back to, when somebody only tries an avatar.
  const [photo, setPhoto] = useState(photoOf(profile.image));
  const image = profile.image || null;

  const save = useMutation({
    scope: { id: "picture" },
    mutationFn: async (picture: string | null) => {
      const { error } = await authClient.updateUser({ image: picture });
      if (error) throw new Error(error.message || "We couldn't save your picture. Please try again.");
    },
    onError: (error) => {
      toast.error(messageOf(error));
      queries.invalidateQueries({ queryKey: ["me"] });
    },
  });

  const choose = (picture: string | null) => {
    queries.setQueriesData<Profile>({ queryKey: ["me"] }, (me) => me && { ...me, image: picture });
    clearTimeout(later.current);
    later.current = setTimeout(() => save.mutate(picture), PAUSE);
  };

  return (
    <Panel
      title="Your picture"
      action={
        <span role="status" className="font-semibold text-dim">
          {save.isPending ? "Saving" : save.isSuccess && "Saved"}
        </span>
      }
    >
      <p id={`${group}-text`}>Pick an avatar or use a photo of your own. {profile.store ? "People see it on your shop and next to your reviews." : "People see it next to your reviews."}</p>
      <div role="radiogroup" aria-label="Your picture" aria-describedby={`${group}-text`} className="mt-5 grid grid-cols-4 gap-x-3 gap-y-4 min-[22rem]:grid-cols-5 sm:max-w-[38rem] sm:grid-cols-7 sm:gap-x-4 sm:gap-y-5">
        {photo && (
          <Choice group={group} label="Your photo" chosen={image === photo} onChoose={() => choose(photo)}>
            {/* eslint-disable-next-line @next/next/no-img-element -- it can come from any address */}
            <img src={photo} alt="" className="size-full object-cover" />
          </Choice>
        )}
        {avatars.map(({ id, label }) => (
          <Choice key={id} group={group} label={label} chosen={image === avatarUrl(id)} onChoose={() => choose(avatarUrl(id))}>
            <Image src={avatarUrl(id)} alt="" width={168} height={168} loading="eager" className="size-full" />
          </Choice>
        ))}
        <Choice group={group} label="Only your initials" chosen={!image} onChoose={() => choose(null)}>
          <span className="grid size-full place-items-center bg-pop text-xl font-semibold text-char">{initialsOf(profile.name)}</span>
        </Choice>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <ImageButton
          label={photo ? "Upload another photo" : "Upload a photo"}
          onUploaded={(url) => {
            setPhoto(url);
            choose(url);
          }}
        />
        <span className="text-sm text-dim">JPG, PNG or WebP, up to 4 MB</span>
      </div>
    </Panel>
  );
}
