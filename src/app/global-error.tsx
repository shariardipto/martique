"use client";

import { Paints } from "@/components/art/kit";
import { Broken, type BrokenProps } from "@/features/notices/broken";
import { fonts } from "./fonts";
import "./globals.css";

/** The last net: the frame of the whole site broke, so this page brings its own. */
export default function GlobalError(props: BrokenProps) {
  return (
    <html lang="en" className={fonts}>
      <body>
        <title>Something went wrong | Martique</title>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <Paints />
        <main className="night grid min-h-svh items-center bg-stage">
          <Broken {...props} />
        </main>
      </body>
    </html>
  );
}
