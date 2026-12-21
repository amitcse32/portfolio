"use client";

import { useState } from "react";
import { IdDemo } from "./IdDemo";
import { MapDemo } from "./MapDemo";
import { SeatDemo } from "./SeatDemo";

const demos = { id: IdDemo, map: MapDemo, seats: SeatDemo };
type Scene = keyof typeof demos;

export function Hero() {
  const [scene, setScene] = useState<Scene>("id");
  const Demo = demos[scene];

  const pick = (id: Scene, label: string) => (
    <button type="button" className="pick" aria-pressed={scene === id} onClick={() => setScene(id)}>
      {label}
    </button>
  );

  return (
    <div className="hero" data-scene={scene}>
      <header className="wrap header">
        <a href="#main" className="name">Amit Sharma</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="nav-cta">Contact</a>
        </nav>
      </header>
      <div className="wrap hero-grid">
        <div>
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
          <div className="stage-in" key={scene}><Demo /></div>
          <p className="stage-note">Working demo with sample data. Pick a phrase in the headline to switch.</p>
        </div>
      </div>
    </div>
  );
}
