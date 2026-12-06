import { ImageResponse } from "next/og";

// Browser tab icon: the navbar's "JS" mark, white on teal.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 7,
          color: "white",
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: -0.5,
          // Only a regular-weight font is bundled; a same-colour stroke
          // thickens the letters to match the bold navbar logo.
          WebkitTextStroke: "0.9px white",
        }}
      >
        JS
      </div>
    ),
    size
  );
}
