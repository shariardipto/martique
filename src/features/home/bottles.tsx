import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BottleTop, Shore } from "@/components/art/beach";
import { rippleImage, waveImage } from "@/components/art/patterns";
import { Price } from "@/components/shared/price";
import { formatDay } from "@/lib/format";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The newest products, washed ashore as messages in bottles. Two in a row on small screens, four on wide ones. Every row floats between two waves. */
export function Bottles({ products }: { products: Product[] }) {
  return (
    <ul className="relative mx-auto grid w-full max-w-[84rem] grid-cols-2 items-end gap-x-5 px-5 sm:gap-x-12 sm:px-12 lg:grid-cols-4 lg:px-8">
      {products.map((product, index) => {
        const last = index === products.length - 1;
        const pair = index % 2 === 1;
        const four = index % 4 === 3;
        return [
          <Bottle key={product.id} product={product} index={index} />,
          (pair || last) && <Waves key={`waves-${index}`} index={index} className={cn(!four && !last && "lg:hidden")} shore={index < 2 ? (last ? "block" : "lg:hidden") : index < 4 && last ? "max-lg:hidden" : undefined} />,
        ];
      })}
    </ul>
  );
}

const row = (index: number, layer: number) => ({ "--two": Math.floor(index / 2) * 3 + layer, "--four": Math.floor(index / 4) * 3 + layer }) as CSSProperties;
const stack = "z-(--two) lg:z-(--four)";

/** Water behind the bottles and in front of them. Both waves go their own way. */
function Waves({ index, className, shore }: { index: number; className?: string; shore?: string }) {
  return (
    <li aria-hidden className={cn("pointer-events-none relative col-span-full h-0", className)}>
      <div style={row(index, 0)} className={cn("absolute -top-26 left-1/2 w-screen -translate-x-1/2 sm:-top-32", stack)}>
        {shore && <Shore className={cn("absolute bottom-[calc(100%-3rem)] left-1/2 w-[min(100vw,90rem)] min-w-[48rem] -translate-x-1/2", shore)} />}
        <Wave wide={150} water="#a9cadd" speed="26s" />
      </div>
      <div style={row(index, 2)} className={cn("absolute -top-15 left-1/2 w-screen -translate-x-1/2 sm:-top-18", stack)}>
        <Wave wide={190} water="#86adc6" speed="19s" back />
      </div>
    </li>
  );
}

const Wave = ({ wide, water, speed, back }: { wide: number; water: string; speed: string; back?: boolean }) => (
  <>
    <div
      style={{ "--wide": `${wide}px`, backgroundImage: waveImage(wide, water), animationDuration: speed, animationDirection: back ? "reverse" : undefined } as CSSProperties}
      className="relative h-14 w-[calc(100%+var(--wide))] animate-[drift_20s_linear_infinite] bg-repeat-x"
    />
    <div style={{ backgroundColor: water, backgroundImage: back ? rippleImage : undefined }} className="relative -mt-px h-[44rem] bg-top" />
  </>
);

function Bottle({ product, index }: { product: Product; index: number }) {
  return (
    <li style={{ "--h": product.hue, ...row(index, 1) } as CSSProperties} className={cn("hued group @container relative max-lg:nth-[n+4]:mt-10", stack)}>
      <div style={{ animationDelay: `${-index * 1.7}s`, animationDuration: `${6 + (index % 3) * 0.9}s` }} className="relative animate-[afloat_6s_ease-in-out_infinite] pt-6 [--u:0.3334cqw] group-hover:[animation-play-state:paused]">
        <BottleTop className="relative block w-full overflow-visible" />
        <Tag product={product} newest={index === 0} />
        <div className="relative -mx-[1.5px] -mt-px flow-root rounded-b-[calc(var(--u)*48)] border-[3px] border-t-0 border-char bg-linear-to-b from-[oklch(0.94_0.045_var(--h))] to-[oklch(0.8_0.11_var(--h))] px-[calc(var(--u)*24)] pb-[calc(3.2rem+var(--u)*36)]">
          <span aria-hidden className="absolute top-2 bottom-24 left-[calc(var(--u)*8)] w-[calc(var(--u)*7)] rounded-full bg-white" />
          <div className="relative -mt-[calc(var(--u)*26)] border-x-[3px] border-char bg-[#fffaf0] px-[calc(var(--u)*10)] py-[calc(var(--u)*15)] outline-offset-6 outline-brand has-[a:focus-visible]:outline-3">
            <Roll className="-top-[calc(var(--u)*7)]" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-[3px] border-char bg-stage">
              <Image src={product.thumbnail} alt="" fill sizes="(min-width: 64rem) 230px, (min-width: 40rem) 38vw, 34vw" className="object-cover transition-transform duration-500 group-hover:scale-106" />
            </div>
            <p className="mt-2 truncate text-sm text-dim">{product.category.name}</p>
            <h3 className="line-clamp-2 leading-tight font-bold max-[24rem]:line-clamp-3 xl:truncate xl:text-lg">
              <Link href={`/products/${product.slug}`} title={product.name} className="outline-none after:absolute after:-inset-6">
                {product.name}
              </Link>
            </h3>
            <Price price={product.price} className="mt-0.5 block font-medium" />
            <Roll className="-bottom-[calc(var(--u)*7)]" />
          </div>
        </div>
      </div>
    </li>
  );
}

/** The rolled up end of the letter. */
const Roll = ({ className }: { className: string }) => <span aria-hidden className={cn("absolute -inset-x-2 h-[calc(var(--u)*15)] min-h-2.5 rounded-full border-[3px] border-char bg-[#efe3cd]", className)} />;

/** Hangs on the neck of the bottle and says since when it is here. */
const Tag = ({ product, newest }: { product: Product; newest: boolean }) => (
  <p className={cn("absolute top-[calc(1.5rem+var(--u)*62)] left-[calc(var(--u)*200)] max-[24rem]:left-[calc(var(--u)*172)] origin-top-left rotate-6 rounded-md border-[3px] border-char px-2 py-1 text-xs leading-tight whitespace-nowrap transition-transform duration-300 group-hover:rotate-12", newest ? "bg-[#ffc85c]" : "bg-[#fffaf0]")}>
    <span className="block">{newest ? "Newest" : "Added"}</span>
    <time dateTime={product.createdAt} className="block text-sm font-bold">
      {formatDay(product.createdAt)}
    </time>
  </p>
);
