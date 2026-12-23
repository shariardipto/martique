import type { ReactNode } from "react";
import { SingleObject } from "@/components/three/single-object";
import type { ObjectKind } from "@/lib/catalog";

interface NoticeProps {
  title: string;
  text: string;
  object: ObjectKind;
  hue: number;
  children: ReactNode;
}

/** Full-page messages: not found, no access, payment results. */
export function NoticePage({ title, text, object, hue, children }: NoticeProps) {
  return (
    <section className="grid min-h-[78svh] place-items-center night sky bg-stage px-5 py-14">
      <div className="w-full max-w-xl text-center">
        <SingleObject kind={object} hue={hue} className="mx-auto h-60 w-full max-w-md" />
        <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </section>
  );
}
