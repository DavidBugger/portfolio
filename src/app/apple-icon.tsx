import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#080B0A",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "40px",
        }}
      >
        <svg width="118" height="118" viewBox="0 0 64 64" fill="none">
          <path
            d="M11 8H35.5C49.6 8 58 17.4 58 31.5C58 45.8 49.4 56 34.5 56H22L28.5 44.5H34.5C41.8 44.5 46.2 39.4 46.2 31.8C46.2 24.3 41.8 19.5 34.5 19.5H17.5L11 8Z"
            fill="#54E6B0"
          />
          <path d="M6 56L21.8 27H34.2L18.4 56H6Z" fill="#087F5B" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
