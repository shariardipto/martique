import { LogoMark } from "@/components/brand/logo";

export default function Loading() {
  return (
    <div role="status" className="grid min-h-[70svh] place-items-center night sky bg-stage">
      <div className="text-center [perspective:600px]">
        <LogoMark className="mx-auto h-16 animate-[fold_1.6s_ease-in-out_infinite]" />
        <p className="mt-5 font-medium">Loading</p>
      </div>
    </div>
  );
}
