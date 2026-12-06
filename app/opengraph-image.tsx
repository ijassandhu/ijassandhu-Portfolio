import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { heroContent, personalInfo } from "@/data/portfolio";

export const alt = `${personalInfo.name}, AI Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(
    join(process.cwd(), "public/images/Jaskeerat.jpeg")
  );
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 72px",
          backgroundColor: "#f7f8f8",
          backgroundImage:
            "linear-gradient(rgba(17,24,39,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(17,24,39,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#4f858b",
              marginBottom: 20,
            }}
          >
            AI ENGINEER · MCP & CLAUDE INTEGRATIONS
          </div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 900,
              lineHeight: 1,
              color: "#111827",
              marginBottom: 28,
            }}
          >
            {personalInfo.name}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: "#1f2937",
              marginBottom: 24,
            }}
          >
            {heroContent.headline}
          </div>
          <div style={{ fontSize: 24, color: "#4f858b", fontWeight: 700 }}>
            {heroContent.paragraph}
          </div>
        </div>
        {/* ImageResponse renders plain <img>; next/image is not supported here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          height={420}
          src={photoSrc}
          style={{
            borderRadius: 12,
            border: "1px solid #dce4eb",
            objectFit: "cover",
            objectPosition: "center top",
          }}
          width={336}
        />
      </div>
    ),
    size
  );
}
