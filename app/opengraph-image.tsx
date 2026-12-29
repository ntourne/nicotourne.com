import { profile } from "@/content/profile";
import { shareImage, shareImageSize } from "@/lib/share-image";

export const alt = `${profile.name}, ${profile.role} at ${profile.company.name}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    title: profile.name,
    note: `${profile.role} at ${profile.company.name}`,
  });
}
