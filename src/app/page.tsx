import { publicApi } from "@/lib/api";

export default async function Home() {
  const health = await publicApi<{ data: { status: string } }>("/health", 0).catch(() => null);
  return (
    <main className="grid min-h-svh place-items-center bg-stage">
      <h1 className="text-5xl font-extrabold">Martique</h1>
      <p>{health ? "Shop is connected" : "Shop is offline"}</p>
    </main>
  );
}
