"use client";

import { useState } from "react";

const parcels = [
  { id: "A", acres: 42, fill: "#6f9a55", points: "0,0 200,0 170,165 0,145", at: [85, 80] },
  { id: "B", acres: 78, fill: "#9db36a", points: "200,0 480,0 480,135 300,190 170,165", at: [325, 80] },
  { id: "C", acres: 51, fill: "#c4b678", points: "0,145 170,165 190,380 0,380", at: [85, 275] },
  { id: "D", acres: 39, fill: "#5d8752", points: "170,165 300,190 330,380 190,380", at: [247, 290] },
  { id: "E", acres: 64, fill: "#7fa566", points: "300,190 480,135 480,380 330,380", at: [405, 275] },
];

const layers = ["Aerial", "Parcels", "Trails"] as const;
type Layer = (typeof layers)[number];

export function MapDemo() {
  const [on, setOn] = useState<Record<Layer, boolean>>({ Aerial: true, Parcels: true, Trails: true });
  const [selected, setSelected] = useState(parcels[1]);

  return (
    <div className="map-demo">
      <div className="map-layers" role="group" aria-label="Map layers">
        {layers.map((l) => (
          <button key={l} type="button" aria-pressed={on[l]} onClick={() => setOn({ ...on, [l]: !on[l] })}>
            {l}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 480 380" role="group" aria-label="Sample land map">
        <defs>
          <pattern id="rows" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <path d="M0 0H9" stroke="#1d3b20" strokeOpacity=".22" strokeWidth="3" />
          </pattern>
          <pattern id="trees" width="26" height="24" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="6" fill="#2d5a35" />
            <circle cx="19" cy="16" r="6.5" fill="#376b3e" />
          </pattern>
        </defs>
        <rect width="480" height="380" fill="#edf1e6" />
        {on.Aerial && (
          <g>
            {parcels.map((p) => <polygon key={p.id} points={p.points} fill={p.fill} />)}
            <polygon points={parcels[2].points} fill="url(#rows)" />
            <polygon points={parcels[1].points} fill="url(#rows)" />
            <path d="M0 0H200L185 85Q110 120 60 60T0 70z" fill="url(#trees)" />
            <path d="M480 250V380H340L335 330Q400 330 420 280T480 250z" fill="url(#trees)" />
          </g>
        )}
        <path
          d="M-10 215C80 190 130 260 215 240S330 130 490 60"
          fill="none"
          stroke={on.Aerial ? "#5fa7c9" : "#b5d5e4"}
          strokeWidth="15"
        />
        {on.Parcels && parcels.map((p) => (
          <g key={p.id}>
            <polygon
              className="parcel"
              style={on.Aerial ? undefined : { stroke: "#14573c" }}
              points={p.points}
              role="button"
              tabIndex={0}
              aria-pressed={p === selected}
              aria-label={`Parcel ${p.id}, ${p.acres} acres`}
              onClick={() => setSelected(p)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(p);
                }
              }}
            />
            <g className="parcel-tag" transform={`translate(${p.at[0]} ${p.at[1]})`} aria-hidden="true">
              <circle r="15" />
              <text textAnchor="middle" y="5.5">{p.id}</text>
            </g>
          </g>
        ))}
        {on.Trails && (
          <path className="trail" d="M60 390C70 310 130 330 140 250S230 130 270 130 370 230 440 210 470 180 490 185" />
        )}
      </svg>
      <p className="map-info" aria-live="polite">
        {on.Parcels ? (
          <><strong>Parcel {selected.id}</strong><span>{selected.acres} acres</span></>
        ) : (
          <span>Turn on Parcels to select land</span>
        )}
      </p>
    </div>
  );
}
