import { PencilRocket } from "@/components/art/people";
import { Stars } from "@/components/art/scenery";

export default function Loading() {
  return (
    <div role="status" className="night relative grid min-h-[70svh] place-items-center overflow-hidden bg-stage">
      <Stars />
      <div className="relative text-center">
        <PencilRocket className="mx-auto w-48 motion-safe:animate-[bob_1.8s_ease-in-out_infinite]" />
        <p className="mt-5 font-medium">Loading</p>
      </div>
    </div>
  );
}
