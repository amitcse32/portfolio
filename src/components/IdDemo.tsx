"use client";

import { useEffect, useRef, useState } from "react";

type Status = "idle" | "checking" | "verified";
const label: Record<Status, string> = {
  idle: "Verify this card",
  checking: "Checking…",
  verified: "Verified. Check again",
};

export function IdDemo() {
  const [status, setStatus] = useState<Status>("idle");
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "checking") return;
    const t = setTimeout(() => setStatus("verified"), 1400);
    return () => clearTimeout(t);
  }, [status]);

  function tilt(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    card.current.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
    card.current.style.setProperty("--shine", `${((e.clientX - r.left) / r.width) * 100}%`);
    card.current.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 16}deg`);
  }

  function reset() {
    card.current?.style.setProperty("--ry", "0deg");
    card.current?.style.setProperty("--rx", "0deg");
  }

  return (
    <div className="id-demo">
      <div className="id-space" onPointerMove={tilt} onPointerLeave={reset}>
        <div className="id-card" ref={card} data-status={status}>
          <div className="id-top"><span>Digital ID</span><span>Sample</span></div>
          <div className="id-main">
            <svg viewBox="0 0 96 116" className="id-photo" aria-hidden="true">
              <defs><clipPath id="photo"><rect width="96" height="116" rx="10" /></clipPath></defs>
              <g clipPath="url(#photo)">
                <rect width="96" height="116" fill="#b9c8ff" />
                <path d="M8 116c2-28 18-38 40-38s38 10 40 38z" fill="#2340c8" />
                <path d="M38 66h20v18a10 10 0 0 1-20 0z" fill="#d99a72" />
                <ellipse cx="48" cy="50" rx="20" ry="24" fill="#eab08a" />
                <path d="M26 50c-3-26 10-34 24-34 15 0 24 10 20 34-3-10-8-15-14-17-9 4-22 3-26 6-2 3-3 6-4 11z" fill="#1c1f3a" />
              </g>
            </svg>
            <dl>
              <div><dt>Name</dt><dd>Sample Holder</dd></div>
              <div><dt>Card number</dt><dd>0000 1234</dd></div>
              <div><dt>Valid until</dt><dd>31 Dec 2030</dd></div>
            </dl>
          </div>
          <svg className="id-lines" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
            {[20, 26, 32, 38, 44, 50].map((y) => (
              <path key={y} d={`M0 ${y}Q50 ${y - 20} 100 ${y}T200 ${y}T300 ${y}T400 ${y}`} />
            ))}
          </svg>
          <span className="id-foil" aria-hidden="true" />
          <span className="id-scan" aria-hidden="true" />
        </div>
      </div>
      <button
        type="button"
        className="demo-button"
        aria-disabled={status === "checking"}
        onClick={() => status !== "checking" && setStatus("checking")}
      >
        {status === "verified" && (
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path d="m4 10.5 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        <span aria-live="polite">{label[status]}</span>
      </button>
    </div>
  );
}
