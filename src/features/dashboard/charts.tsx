"use client";

import { useState, type ReactNode } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatMoney } from "@/components/shared/price";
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
  data: Point[];
  format?: (value: number) => string;
  axis?: (value: number) => string;
  kind?: "bars" | "line";
}

const plain = (value: number) => value.toLocaleString("en");
const axisText = { fill: "var(--dim)", fontSize: 13 };

/** One measure per chart, in one colour. The same numbers are one click away as a table. */
export function ChartCard({ title, name, data, format = plain, axis = format, kind = "bars" }: ChartProps) {
  const [asTable, setAsTable] = useState(false);
  const shared = { data, margin: { top: 8, right: 8, bottom: 0, left: 0 }, accessibilityLayer: true };
  const parts: ReactNode[] = [
    <CartesianGrid key="grid" vertical={false} stroke="var(--line)" />,
    <XAxis key="x" dataKey="label" tickLine={false} axisLine={{ stroke: "var(--line)" }} tick={axisText} tickMargin={8} minTickGap={12} />,
    <YAxis key="y" width={58} tickLine={false} axisLine={false} tick={axisText} tickFormatter={axis} allowDecimals={false} tickCount={5} />,
    <Tooltip
      key="tip"
      cursor={kind === "bars" ? { fill: "var(--soft)" } : { stroke: "var(--ink)", strokeWidth: 1 }}
      content={({ active, payload, label }) =>
        active && payload?.length ? (
          <div className="rounded-md bg-ink px-3 py-2 text-sm text-surface shadow-lg">
            <p className="opacity-80">{label}</p>
            <p className="font-semibold tabular-nums">
              {name}: {format(Number(payload[0]!.value))}
            </p>
          </div>
        ) : null
      }
    />,
  ];
  return (
    <Panel
      title={title}
      action={
        <button type="button" onClick={() => setAsTable(!asTable)} className="text-sm font-medium whitespace-nowrap underline underline-offset-4">
          {asTable ? "Show chart" : "Show table"}
        </button>
      }
    >
      {asTable ? (
        <div className="h-64 overflow-y-auto">
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-surface">
              <tr>
                <th className="pb-2 font-semibold text-dim">Month</th>
                <th className="pb-2 text-right font-semibold text-dim">{name}</th>
              </tr>
            </thead>
            <tbody>
              {data.map(({ label, value }) => (
                <tr key={label} className="border-t border-line">
                  <td className="py-1.5">{label}</td>
                  <td className="py-1.5 text-right tabular-nums">{format(value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="h-64" role="img" aria-label={`${title}. Use Show table for the numbers.`}>
          <ResponsiveContainer width="100%" height="100%">
            {kind === "bars" ? (
              <BarChart {...shared}>
                {parts}
                <Bar dataKey="value" name={name} fill="var(--brand)" radius={[4, 4, 0, 0]} maxBarSize={24} isAnimationActive={false} />
              </BarChart>
            ) : (
              <AreaChart {...shared}>
                {parts}
                <Area dataKey="value" name={name} type="monotone" stroke="var(--brand)" strokeWidth={2} fill="var(--brand)" fillOpacity={0.12} activeDot={{ r: 5, stroke: "var(--surface)", strokeWidth: 2 }} isAnimationActive={false} />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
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

/** Compares a few named things. Every bar has its own label and number, so nothing depends on colour. */
export function BarList({ title, data }: { title: string; data: { name: string; count: number }[] }) {
  const most = Math.max(1, ...data.map(({ count }) => count));
  return (
    <Panel title={title}>
      <ul className="grid gap-3.5">
        {data.map(({ name, count }) => (
          <li key={name}>
            <div className="mb-1 flex justify-between gap-4 text-[0.95rem]">
              <span>{name}</span>
              <span className="font-semibold tabular-nums">{count}</span>
            </div>
            <div className="h-3 rounded-full bg-soft">
              <div className="h-full rounded-full bg-brand" style={{ width: `${(count / most) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
