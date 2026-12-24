"use client";

import dynamic from "next/dynamic";
import type { Kind } from "./missing";

/*
 * Next.js sends the not-found files along with every page. So these are only doors: the drawing, the search and the rest are fetched when somebody
 * really ends up here.
 */
const Missing = dynamic(() => import("./missing"));
const MissingWithMenu = dynamic(() => import("./missing-with-menu"));

export const MissingPage = ({ kind = "page" }: { kind?: Kind }) => <Missing kind={kind} />;

/** For addresses outside of every layout. It brings the menu and the footer. */
export const MissingAnywhere = () => <MissingWithMenu />;
