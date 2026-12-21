import type { ProjectId } from "@/data/site";

const hill = "M-150-20C-140-110-40-120 30-100S170-70 160 10 60 110-30 100-160 60-150-20z";
const offers = [["Groceries", "10%"], ["Travel", "15%"], ["Dining", "20%"], ["Fuel", "5%"]];

const visuals: Record<ProjectId, React.ReactNode> = {
  wallet: (
    <div className="v-wallet">
      <div className="pass p1"><span>Library card</span></div>
      <div className="pass p2"><span>Swimming pool</span></div>
      <div className="pass p3"><span>Bus ticket</span></div>
      <div className="pass p4"><span>Digital ID</span><i /><b /></div>
    </div>
  ),
  land: (
    <svg viewBox="0 0 560 320" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="#14573c" strokeWidth="2">
        {[1.5, 1.22, 0.96, 0.71, 0.48, 0.26].map((s, i) => (
          <path
            key={s}
            d={hill}
            vectorEffect="non-scaling-stroke"
            transform={`translate(${190 + i * 5} ${165 - i * 4}) rotate(${i * 5}) scale(${s})`}
          />
        ))}
      </g>
      <path d="M205 160C270 210 330 130 440 222" fill="none" stroke="#c23f14" strokeWidth="5" strokeDasharray="1 11" strokeLinecap="round" />
      <path d="M205 160c-18-22-24-31-24-43a24 24 0 0 1 48 0c0 12-6 21-24 43z" fill="#14573c" />
      <circle cx="205" cy="117" r="9" fill="#d5e9da" />
      <circle cx="440" cy="222" r="11" fill="#c23f14" stroke="#fff" strokeWidth="4" />
    </svg>
  ),
  ticket: (
    <div className="v-ticket">
      <div><small>Tonight</small><strong>Row C<br />Seat 5</strong><small>Members’ price</small></div>
      <i />
    </div>
  ),
  chat: (
    <div className="v-chat">
      <p>You grew up in Pune too?</p>
      <p className="me">Until I was nine! Then New Jersey.</p>
      <p>So who makes the better vada pav?</p>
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
