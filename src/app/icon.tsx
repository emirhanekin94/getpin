import { ImageResponse } from "next/og";

export const size = {
  width: 192,
  height: 192,
};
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
          background: "#0F1115",
          borderRadius: 44,
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 9999,
            background: "#2563EB",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
