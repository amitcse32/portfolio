"use client";

import { useRef, useState } from "react";
import { person } from "@/data/site";
import { IdDemo } from "./IdDemo";
import { MapDemo } from "./MapDemo";
import { SeatDemo } from "./SeatDemo";

const demos = { id: IdDemo, map: MapDemo, seats: SeatDemo };
type Scene = keyof typeof demos;

export function Hero() {
  const hero = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ scene: "id" as Scene, from: "id" as Scene, x: 0, y: 0, turn: 0 });
  const Demo = demos[view.scene];

  /** The new colour spreads from the phrase that was picked. */
  function change(scene: Scene, target: HTMLElement) {
    if (scene === view.scene || !hero.current) return;
    const h = hero.current.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    setView({
      scene,
      from: view.scene,
      x: t.left - h.left + t.width / 2,
      y: t.top - h.top + t.height / 2,
      turn: view.turn + 1,
    });
  }

  const pick = (id: Scene, label: string) => (
    <button type="button" className="pick" aria-pressed={view.scene === id} onClick={(e) => change(id, e.currentTarget)}>
      {label}
    </button>
  );

  return (
    <div className="hero" ref={hero} data-scene={view.from}>
      {view.turn > 0 && (
        <span
          key={view.turn}
          className="wipe"
          data-scene={view.scene}
          style={{ "--x": `${view.x}px`, "--y": `${view.y}px` } as React.CSSProperties}
          aria-hidden="true"
        />
      )}
      <div className="hero-in wrap">
        <p className="name">{person.name}</p>
        <div className="hero-grid">
          <div className="pitch">
            <h1>
              I build the screens behind {pick("id", "digital ID cards")}, {pick("map", "land maps")} and{" "}
              {pick("seats", "event seats")}.
            </h1>
            <p className="lede">
              I’m a senior UI developer with 13+ years of experience. I take web and mobile products from
              the first React component to a live deployment on AWS.
            </p>
            <div className="actions">
              <a className="button button-light" href="#contact">Start a project</a>
              <a className="button button-ghost" href="#work">See my work</a>
            </div>
          </div>
          <div className="stage">
            <div className="stage-in" key={view.scene}><Demo /></div>
            <p className="stage-note">Working demo with sample data. Pick a phrase in the headline to switch.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
