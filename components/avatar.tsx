import Image from "next/image";
import { profile } from "@/content/profile";
import avatar from "@/public/avatar.jpg";
import pixels from "@/public/avatar-pixels.png";

/** The profile picture. On hover it breaks into big pixels and comes back. */
export function Avatar() {
  return (
    <div className="group relative size-16 shrink-0 overflow-hidden rounded-md sm:size-24">
      <Image
        src={avatar}
        alt={`Pixel art portrait of ${profile.name}`}
        loading="eager"
        sizes="96px"
        className="size-full"
      />
      {/* Three frames side by side: the picture in 24, 12 and 6 pixels. */}
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url("${pixels.src}")` }}
        className="absolute inset-0 bg-[length:300%_100%] opacity-0 [image-rendering:pixelated] motion-safe:group-hover:animate-pixelate"
      />
    </div>
  );
}
