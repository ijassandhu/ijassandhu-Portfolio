import { ImageResponse } from "next/og";

// Home-screen icon for iPhone/iPad. iOS rounds the corners itself,
// so this is a full square.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#4f858b",
          color: "white",
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: -3,
          // Only a regular-weight font is bundled; a same-colour stroke
          // thickens the letters to match the bold navbar logo.
          WebkitTextStroke: "4px white",
        }}
      >
        JS
      </div>
    ),
    size
  );
}
