import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

// A file named opengraph-image in the app folder is picked up by Next.js
// automatically: it generates the picture and adds the og:image tag.
export const alt = `${siteConfig.name} | ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture is described with a small subset of HTML and CSS.
// Every element with children needs display: "flex".
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 80,
          background: "#151515",
          color: "#ededed",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#7fa3d9",
          }}
        >
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700 }}>
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontSize: 40,
              color: "#a3a3a3",
            }}
          >
            {siteConfig.title}
          </div>
        </div>

        <div
          style={{ display: "flex", width: 120, height: 8, background: "#7fa3d9" }}
        />
      </div>
    ),
    { ...size },
  );
}