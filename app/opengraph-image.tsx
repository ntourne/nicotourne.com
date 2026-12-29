import { profile } from "@/content/profile";
import { shareImage, shareImageSize } from "@/lib/share-image";

export const alt = `${profile.name}. ${profile.tagline}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    title: profile.name,
    note: profile.tagline,
  });
}
