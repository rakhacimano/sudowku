import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// Alternating warm tones for the 9 cells
const CELL_COLORS = [
  "#514b43",
  "#7f776d",
  "#514b43",
  "#7f776d",
  "#514b43",
  "#7f776d",
  "#514b43",
  "#7f776d",
  "#514b43",
];

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#27231e",
        borderRadius: "20%",
      }}
    >
      {/* 3×3 grid of numbered cells */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            style={{
              display: "flex",
              gap: "14px",
            }}
          >
            {[0, 1, 2].map((col) => {
              const idx = row * 3 + col;
              return (
                <div
                  key={col}
                  style={{
                    width: "112px",
                    height: "112px",
                    background: CELL_COLORS[idx],
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "56px",
                    fontWeight: "700",
                    color: "#f5f1ed",
                  }}
                >
                  {NUMBERS[idx]}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>,
    { ...size },
  );
}
