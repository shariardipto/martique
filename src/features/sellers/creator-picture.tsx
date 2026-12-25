import { AvatarArt } from "@/components/art/avatars";
import { AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { isAvatar, photoOf } from "@/lib/avatars";

/** For inside an <Avatar>: the photo of a creator, the avatar they chose, or a drawn face until they choose one. `look` comes from ./looks.ts. */
export function CreatorPicture({ image, look }: { image?: string | null; look: number }) {
  const photo = photoOf(image);
  return (
    <>
      {photo && <AvatarImage src={photo} alt="" className="object-cover" />}
      <AvatarFallback>
        <AvatarArt index={look} plain={!isAvatar(image)} className="size-full" />
      </AvatarFallback>
    </>
  );
}
