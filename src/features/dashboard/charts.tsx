"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { INK } from "@/components/art/kit";
import { ProductArt } from "@/components/art/objects";
import { formatMoney } from "@/components/shared/price";
import { Seen } from "@/components/shared/seen";
import type { ObjectKind } from "@/lib/catalog";
import { formatMonth } from "@/lib/format";
import { useRegion } from "@/lib/region";
import type { Amount } from "@/lib/types";
import { Panel } from "./parts";

interface Point {
  label: string;
  value: number;
}
interface ChartProps {
  title: string;
  /** What one value is, for the tooltip and the table: "Sales", "Earnings". */
  name: string;
  /** One value per month. The last month is not over yet. */
  data: Point[];
  format?: (value: number) => string;
  axis?: (value: number) => string;
  kind?: "bars" | "line";
}

const plain = (value: number) => value.toLocaleString("en");
const axisText = { fill: "var(--dim)", fontSize: 13, fontWeight: 500 };

/** The whole name of a month where there is room, otherwise its first letter. */
const MonthTick = ({ x, y, payload }: { x?: number | string; y?: number | string; payload?: { value: string } }) => (
  <text x={x} y={Number(y) + 12} textAnchor="middle" fill="var(--dim)" fontSize={13} fontWeight={500}>
    <tspan className="@max-lg:hidden">{payload?.value}</tspan>
    <tspan className="@lg:hidden">{payload?.value[0]}</tspan>
  </text>
);

/** One measure per chart, in one colour. The same numbers are one click away as a table. */
export function ChartCard({ title, name, data, format = plain, axis = format, kind = "bars" }: ChartProps) {
  const [asTable, setAsTable] = useState(false);
  const id = useId();
  const last = data.length - 1;
  const best = data.reduce((top, { value }, i) => (value > data[top]!.value ? i : top), 0);
  const nothing = data.every(({ value }) => !value);
  const said = ({ label }: Point, i: number) => (i === last ? `${label}, so far` : label);
  const shared = { data, margin: { top: 26, right: 10, bottom: 0, left: 0 }, accessibilityLayer: true };
  const parts: ReactNode[] = [
    <defs key="paint">
      <linearGradient id={`${id}-full`} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="oklch(0.87 0.11 var(--h))" />
        <stop offset="1" stopColor="oklch(0.76 0.155 var(--h))" />
      </linearGradient>
      <pattern id={`${id}-part`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 0h10v10H0z" fill="#fffaf0" />
        <path d="M0 0h5v10H0z" fill="oklch(0.82 0.13 var(--h))" />
      </pattern>
    </defs>,
    <CartesianGrid key="grid" vertical={false} stroke="var(--line)" strokeDasharray="2 7" strokeLinecap="round" strokeWidth={2} />,
    <XAxis key="x" dataKey="label" interval={0} tickLine={false} axisLine={{ stroke: INK, strokeWidth: 2.5, strokeLinecap: "round" }} tick={<MonthTick />} tickMargin={6} height={28} />,
    <YAxis key="y" width={52} tickLine={false} axisLine={false} tick={axisText} tickFormatter={axis} allowDecimals={false} tickCount={5} />,
    <Tooltip
      key="tip"
      isAnimationActive={false}
      cursor={kind === "bars" ? { fill: "var(--soft)" } : { stroke: INK, strokeWidth: 2.5, strokeDasharray: "2 7", strokeLinecap: "round" }}
      content={({ active, payload, label }) =>
        active && payload?.length ? (
          <div className="rounded-lg border-[2.5px] border-outline bg-[#fffaf0] px-3 py-1.5 shadow-[-3px_3px_0_var(--outline)]">
            <p className="text-sm text-dim">{label === data[last]!.label ? `${label}, so far` : label}</p>
            <p className="font-bold tabular-nums">
              {name}: {format(Number(payload[0]!.value))}
            </p>
          </div>
        ) : null
      }
    />,
  ];
  /** Only the best month has its number on it. */
  const topLabel = (
    <LabelList
      dataKey="value"
      content={({ x, y, width, index, value }) =>
        index === best && !nothing ? (
          <text x={Number(x) + Number(width ?? 0) / 2} y={Number(y) - 10} textAnchor={best === last && kind === "line" ? "end" : "middle"} fontSize={14} fontWeight={700} fill={INK}>
            {axis(Number(value))}
          </text>
        ) : null
      }
    />
  );
  return (
    <Panel
      title={title}
      className="flex flex-col"
      action={
        <button type="button" onClick={() => setAsTable(!asTable)} className="-my-1 py-1 text-sm font-semibold whitespace-nowrap underline underline-offset-4 hover:decoration-[3px]">
          {asTable ? "Show chart" : "Show table"}
        </button>
      }
    >
      {asTable ? (
        <div className="h-64 overflow-y-auto pr-2" tabIndex={0} role="region" aria-label={`${title}, as a table`}>
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-surface">
              <tr>
                <th className="pb-2 font-semibold text-dim">Month</th>
                <th className="pb-2 text-right font-semibold text-dim">{name}</th>
              </tr>
            </thead>
            <tbody>
              {data.map((point, i) => (
                <tr key={point.label} className="border-t-2 border-dotted border-char/25">
                  <td className="py-1.5">{said(point, i)}</td>
                  <td className="py-1.5 text-right font-semibold tabular-nums">{format(point.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Seen className="@container relative min-h-64 flex-1" role="img" aria-label={`${title}. Use Show table for the numbers.`}>
          <div className="absolute inset-0">
          <ResponsiveContainer width="100%" height="100%">
            {kind === "bars" ? (
              <BarChart {...shared} className="[&_.recharts-bar-rectangle]:origin-bottom [&_.recharts-bar-rectangle]:[transform-box:fill-box] on:[&_.recharts-bar-rectangle]:animate-[grow_600ms_cubic-bezier(0.3,1.4,0.5,1)_backwards]">
                {parts}
                <Bar
                  dataKey="value"
                  name={name}
                  maxBarSize={30}
                  isAnimationActive={false}
                  shape={({ x, y, width, height, index }: { x?: number; y?: number; width?: number; height?: number; index?: number }) => {
                    const [left, top, wide, tall] = [Number(x), Number(y), Number(width), Number(height)];
                    if (!(tall > 0)) return <g />;
                    const r = Math.min(7, tall, wide / 2);
                    return (
                      <path
                        d={`M${left} ${top + tall}v${-(tall - r)}q0 ${-r} ${r} ${-r}h${wide - 2 * r}q${r} 0 ${r} ${r}v${tall - r}z`}
                        fill={`url(#${id}-${index === last ? "part" : "full"})`}
                        stroke={INK}
                        strokeWidth={2.5}
                        strokeLinejoin="round"
                      />
                    );
                  }}
                >
                  {topLabel}
                </Bar>
              </BarChart>
            ) : (
              <AreaChart {...shared} className="on:[&_.recharts-area]:animate-[unroll_800ms_ease-out]">
                {parts}
                <Area
                  dataKey="value"
                  name={name}
                  type="linear"
                  stroke={INK}
                  strokeWidth={3}
                  strokeLinejoin="round"
                  fill={`url(#${id}-full)`}
                  fillOpacity={0.75}
                  dot={{ r: 4.5, fill: "#fffaf0", fillOpacity: 1, stroke: INK, strokeWidth: 2.5 }}
                  activeDot={{ r: 7, fill: "var(--pop)", stroke: INK, strokeWidth: 3 }}
                  isAnimationActive={false}
                >
                  {topLabel}
                </Area>
              </AreaChart>
            )}
          </ResponsiveContainer>
          </div>
          {nothing && <p className="absolute inset-0 grid place-items-center text-dim">Nothing yet. The first month will show up here.</p>}
        </Seen>
      )}
    </Panel>
  );
}

/** A money chart in the visitor's currency. */
export function MoneyChart({ data, ...props }: Omit<ChartProps, "data" | "format" | "axis"> & { data: { month: string; amount: Amount }[] }) {
  const currency = useRegion() === "BD" ? "BDT" : "USD";
  const short = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
  return (
    <ChartCard
      {...props}
      data={data.map(({ month, amount }) => ({ label: formatMonth(month), value: amount[currency] }))}
      format={(value) => formatMoney(value, currency)}
      axis={(value) => `${currency === "BDT" ? "৳" : "$"}${short.format(value / 100)}`}
    />
  );
}

/** Compares the product types. Every bar has its own drawing, name and number, so nothing depends on colour. */
export function ShelfList({ title, data, href }: { title: string; data: { name: string; object?: string; count: number }[]; href: string }) {
  const most = Math.max(1, ...data.map(({ count }) => count));
  return (
    <Panel
      title={title}
      action={
        <Link href={href} className="font-semibold underline underline-offset-4 hover:decoration-[3px]">
          Categories
        </Link>
      }
    >
      <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 xl:grid-cols-1">
          {data.map(({ name, object, count }) => (
            <li key={name} className="flex items-center gap-3">
              {object && <ProductArt kind={object as ObjectKind} line={5} className="w-11 shrink-0" />}
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex justify-between gap-4 text-[0.95rem] leading-tight font-medium">
                  <span className="truncate">{name}</span>
                  <span className="font-bold tabular-nums">{count}</span>
                </div>
                <div className="h-3.5 rounded-full bg-soft">
                  <div className="h-full rounded-full border-[2.5px] border-outline bg-pop" style={{ width: `${(count / most) * 100}%` }} />
                </div>
              </div>
            </li>
          ))}
      </ul>
    </Panel>
  );
}
