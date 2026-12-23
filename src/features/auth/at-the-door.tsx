import { Doorman } from "@/components/art/door";
import { ProductArt } from "@/components/art/objects";

/** Who and what is in front of the door, for `AuthLayout`: Fold, and a few things that wait for you. */
export const AtTheDoor = {
  art: <Doorman className="absolute right-3 bottom-full -mb-[2.3rem] w-[36vw] max-w-36 lg:right-full lg:bottom-0 lg:mr-12 lg:mb-0 lg:w-64 lg:max-w-none xl:w-80" />,
  extra: (
    <div className="absolute bottom-[10.6rem] hidden items-end gap-5 xl:flex">
      <ProductArt kind="browser" className="w-44" />
      <ProductArt kind="book" className="hidden w-32 min-[1400px]:block" />
    </div>
  ),
};
