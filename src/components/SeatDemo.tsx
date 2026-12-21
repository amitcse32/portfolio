"use client";

import { useState } from "react";

const rows = ["A", "B", "C", "D", "E", "F"];
const taken = new Set(["A3", "A4", "A7", "B2", "B5", "B6", "B7", "C1", "C4", "C8", "D3", "D4", "D5", "E6", "E7", "F2", "F8"]);

export function SeatDemo() {
  const [picked, setPicked] = useState<string[]>(["C5", "C6"]);
  const count = picked.length;

  const toggle = (s: string) =>
    setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s].sort()));

  return (
    <div className="seat-demo">
      <div className="seat-screen">Stage</div>
      <div className="seats" role="group" aria-label="Sample seating plan">
        {rows.map((r, i) => (
          <div className="seat-row" key={r} style={{ "--bow": `${i * 4}px` } as React.CSSProperties}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
              const s = `${r}${n}`;
              const gone = taken.has(s);
              return (
                <button
                  key={s}
                  type="button"
                  className="seat"
                  disabled={gone}
                  aria-pressed={picked.includes(s)}
                  aria-label={gone ? `Seat ${s}, taken` : `Seat ${s}`}
                  onClick={() => toggle(s)}
                >
                  {n}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className="seat-total" aria-live="polite">
        <strong>{count === 0 ? "No seats yet" : `${count} ${count === 1 ? "seat" : "seats"}`}</strong>
        <span>{count === 0 ? "Pick any free seat" : picked.join(", ")}</span>
      </p>
    </div>
  );
}
