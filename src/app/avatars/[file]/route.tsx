import { AvatarArt } from "@/components/art/avatars";
import { Gradients } from "@/components/art/kit";
import { avatarAt, avatars } from "@/lib/avatars";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => avatars.map(({ id }) => ({ file: `${id}.svg` }));

/** The avatars as pictures, for example /avatars/cat.svg. They are made once, when the site is built. */
export async function GET(_request: Request, { params }: RouteContext<"/avatars/[file]">) {
  const { file } = await params;
  // Next.js refuses a normal import of this.
  const { renderToStaticMarkup } = await import("react-dom/server");
  const picture = renderToStaticMarkup(
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 168 168" width={168} height={168} style={{ "--char": "#2e2c2f" } as React.CSSProperties}>
      <defs>
        <Gradients />
      </defs>
      <AvatarArt index={avatarAt(`/avatars/${file}`)} />
    </svg>,
  );
  return new Response(picture, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" } });
}
