import type { ReactNode } from "react";
import { SingleObject } from "@/components/three/single-object";
import type { ObjectKind } from "@/lib/catalog";

interface AuthLayoutProps {
  title: string;
  text: string;
  object: ObjectKind;
  children: ReactNode;
}

export function AuthLayout({ title, text, object, children }: AuthLayoutProps) {
  return (
    <div className="grid lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-2">
      <div className="flex flex-col justify-center night sky bg-stage px-5 pt-8 pb-10 sm:px-8 lg:px-16">
        <div className="mx-auto w-full max-w-md lg:max-w-lg">
          <SingleObject kind={object} hue={195} className="hidden h-72 w-full lg:block" />
          <h1 className="text-4xl leading-[1.05] font-extrabold sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-sm text-lg">{text}</p>
        </div>
      </div>
      <div className="flex items-center px-5 py-12 sm:px-8 lg:px-16">
        <div className="mx-auto w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
