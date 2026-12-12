import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

/**
 * Simplified 'N' monogram favicon in Deep Navy (#101D32) and Antique Gold (#B99A62).
 * Once /public/images/nayayam-monogram.webp is provided, this route can be updated
 * or supplemented with a cropped official monogram asset.
 */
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
          backgroundColor: "#101D32",
          border: "1.5px solid #B99A62",
          color: "#B99A62",
          fontFamily: "Georgia, serif",
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: "0.02em",
        }}
      >
        N
      </div>
    ),
    {
      ...size,
    }
  );
}
