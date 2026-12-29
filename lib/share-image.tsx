import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

/** The image shown when a page is shared on social networks and in chats. */
export function shareImage({ title, note }: { title: string; note: string }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 88,
        background: "#111112",
        color: "#ececee",
      }}
    >
      <div
        style={{
          fontSize: title.length > 50 ? 64 : 80,
          lineHeight: 1.15,
          letterSpacing: "-0.03em",
        }}
      >
        {title}
      </div>
      <div style={{ fontSize: 34, color: "#9d9da5" }}>{note}</div>
    </div>,
    shareImageSize,
  );
}
