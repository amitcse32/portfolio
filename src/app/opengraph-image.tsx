import { ImageResponse } from "next/og";
import { person } from "@/data/site";

export const alt = `${person.name}, ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", background: "#2340c8", color: "#fff", padding: 72,
        }}
      >
        <div style={{ fontSize: 36 }}>{person.name}</div>
        <div style={{ fontSize: 76, lineHeight: 1.1, letterSpacing: -2, maxWidth: 1000 }}>
          I build the screens behind digital ID cards, land maps and event seats.
        </div>
        <div style={{ fontSize: 32 }}>{`${person.role}: React, Next.js, TypeScript`}</div>
      </div>
    ),
    size,
  );
}
