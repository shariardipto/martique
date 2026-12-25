import { cn } from "@/lib/utils";
import { Art, type ArtProps } from "./kit";

/** The magnifying glass of the search. Its line has the colour of the text around it, so it is on the dark menu and on the light one. */
export const Glass = ({ className, ...props }: ArtProps) => (
  <Art box="0 0 60 60" line={5} className={cn("stroke-current", className)} {...props}>
    <path d="M37 37L51 51" strokeWidth={15} />
    <path d="M39.5 39.5L51 51" strokeWidth={6} stroke="var(--pop)" />
    <circle cx={24} cy={24} r={18.5} fill="#bfe4ee" />
    <path d="M13.5 24A10.5 10.5 0 0 1 24 13.5" stroke="#fff" strokeWidth={4.5} />
  </Art>
);
