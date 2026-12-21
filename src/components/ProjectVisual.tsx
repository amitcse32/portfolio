import type { ProjectId } from "@/data/site";

const hill = "M-150-20C-140-110-40-120 30-100S170-70 160 10 60 110-30 100-160 60-150-20z";
const offers = [["Groceries", "10%"], ["Travel", "15%"], ["Dining", "20%"], ["Fuel", "5%"]];
const stops = [[92, 452], [262, 372], [178, 268], [330, 178]];

const visuals: Record<ProjectId, React.ReactNode> = {
  wallet: (
    <div className="v-wallet">
      <div className="pass p1"><span>Library card</span></div>
      <div className="pass p2"><span>Swimming pool</span></div>
      <div className="pass p3"><span>Bus ticket</span></div>
      <div className="pass p4"><span>Digital ID</span><i /><b /></div>
    </div>
  ),
  journey: (
    <svg viewBox="0 0 520 520" preserveAspectRatio="xMinYMax slice">
      <circle className="sun" cx="372" cy="140" r="86" fill="#fff3d6" />
      <path d="M0 520 140 235l70 60 150-175 180 210v190z" fill="#e58a3a" />
      <path d="M0 520 165 335l95 50 120-95 160 120v110z" fill="#b4522a" />
      <path d="M92 452C200 440 300 420 262 372S120 320 178 268s120-30 152-90" fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="1 15" strokeLinecap="round" />
      {stops.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i === 3 ? 20 : 14} fill={i === 3 ? "#3b1330" : "#fff"} stroke={i === 3 ? "#fff" : "#3b1330"} strokeWidth="6" />
      ))}
    </svg>
  ),
  quiz: (
    <div className="v-quiz">
      <i />
      <strong>What matters most to you?</strong>
      <span>More energy</span>
      <span className="on">Lasting habits</span>
      <span>Better sleep</span>
      <b>Continue</b>
    </div>
  ),
  land: (
    <svg viewBox="0 0 520 520" preserveAspectRatio="xMidYMid slice">
      <g className="contours" fill="none" stroke="#a9dcb9" strokeWidth="2">
        {[2.9, 2.5, 2.12, 1.78, 1.46, 1.16, 0.88, 0.62, 0.38].map((s, i) => (
          <path
            key={s}
            d={hill}
            vectorEffect="non-scaling-stroke"
            transform={`translate(${225 + i * 5} ${270 - i * 5}) rotate(${i * 5}) scale(${s})`}
          />
        ))}
      </g>
      <path d="M262 236C330 300 370 210 440 372" fill="none" stroke="#ffd666" strokeWidth="6" strokeDasharray="1 14" strokeLinecap="round" />
      <path d="M262 236c-27-33-36-46-36-64a36 36 0 0 1 72 0c0 18-9 31-36 64z" fill="#fff" />
      <circle cx="262" cy="171" r="13" fill="#14573c" />
      <circle cx="440" cy="372" r="14" fill="#ffd666" stroke="#fff" strokeWidth="5" />
    </svg>
  ),
  ticket: (
    <div className="v-ticket">
      <div><small>Tonight</small><strong>Row C<br />Seat 5</strong><small>Members’ price</small></div>
      <i />
    </div>
  ),
  tag: (
    <svg viewBox="0 0 520 520" preserveAspectRatio="xMidYMid slice">
      <path d="M50 -30Q260 290 470 -30" fill="none" stroke="#c8371b" strokeWidth="42" />
      <path d="M50 -30Q260 290 470 -30" fill="none" stroke="#ff9d80" strokeWidth="3" strokeDasharray="12 10" />
      <g className="swing">
        <circle cx="260" cy="162" r="24" fill="none" stroke="#fff" strokeWidth="9" />
        <circle cx="260" cy="322" r="138" fill="#ffd666" />
        <circle cx="260" cy="322" r="120" fill="none" stroke="#b27d00" strokeWidth="3" />
        <circle cx="260" cy="203" r="11" fill="#0d4a47" />
        <g fill="#0d4a47">
          <ellipse cx="196" cy="310" rx="19" ry="26" transform="rotate(-24 196 310)" />
          <ellipse cx="236" cy="276" rx="20" ry="28" transform="rotate(-7 236 276)" />
          <ellipse cx="284" cy="276" rx="20" ry="28" transform="rotate(7 284 276)" />
          <ellipse cx="324" cy="310" rx="19" ry="26" transform="rotate(24 324 310)" />
          <path d="M260 322c30 0 54 36 54 58 0 20-18 27-32 23-9-3-15-4-22-4s-13 1-22 4c-14 4-32-3-32-23 0-22 24-58 54-58z" />
        </g>
      </g>
    </svg>
  ),
  chat: (
    <div className="v-chat">
      <p>You grew up in Pune too?</p>
      <p className="me">Until I was nine! Then New Jersey.</p>
      <p>So who makes the better vada pav?</p>
      <p className="me">Ask me in person.</p>
    </div>
  ),
  offers: (
    <div className="v-offers">
      {offers.map(([name, value]) => (
        <div key={name}><strong>{value}</strong><span>{name}</span></div>
      ))}
    </div>
  ),
};

export function ProjectVisual({ id }: { id: ProjectId }) {
  return <div className="visual" aria-hidden="true">{visuals[id]}</div>;
}
