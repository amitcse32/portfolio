import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { ProjectVisual } from "@/components/ProjectVisual";
import { contact, experience, person, projects, services, siteUrl, skills } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  description: person.description,
  url: siteUrl,
  sameAs: [contact.linkedin, contact.github].filter(Boolean),
  alumniOf: "Chitkara University",
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "React Native", "AWS"],
};

const links = [
  { label: "WhatsApp", href: contact.whatsapp && `https://wa.me/${contact.whatsapp}` },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
].filter((l) => l.href);

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main">
        <Hero />

        <section id="work" className="section wrap">
          <h2>Selected work</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.id} className={`project project-${p.id}`}>
                <ProjectVisual id={p.id} />
                <div className="project-body">
                  <div>
                    <h3>{p.name}</h3>
                    <p className="meta">{[p.role, p.place].filter(Boolean).join(", ")}</p>
                    <p className="summary">{p.summary}</p>
                  </div>
                  <div>
                    <ul className="points">
                      {p.points.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                    <ul className="tags" aria-label="Technology">
                      {p.tech.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="note">Images are illustrations, not screenshots of the client products.</p>
        </section>

        <section id="services" className="services">
          <div className="wrap section split">
            <div className="split-head">
              <h2>What I can do for you</h2>
              <a className="button button-light" href="#contact">Start a project</a>
            </div>
            <dl className="service-list">
              {services.map((s) => (
                <div key={s.title}>
                  <dt>{s.title}</dt>
                  <dd>{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="experience" className="section wrap split">
          <div className="split-head">
            <h2>Junior to senior, in one company</h2>
            <p>
              I joined CS Soft Solutions in India straight from university in 2013. Today I lead
              sprints, review code and mentor other engineers there.
            </p>
            <p className="meta">B.Tech in Computer Science Engineering, Chitkara University, 2009 to 2013</p>
          </div>
          <ol className="jobs">
            {experience.map((j) => (
              <li key={j.from}>
                <p className="years">{j.from}<span> to {j.to}</span></p>
                <div>
                  <h3>{j.title}</h3>
                  <p>{j.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="toolkit" className="section wrap toolkit">
          <h2>Toolkit</h2>
          <dl>
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="contact">
          <div className="wrap section split">
            <div className="split-head">
              <h2>Tell me what you’re building</h2>
              <p>A few lines are enough: what it is, who it’s for, and where you’re stuck.</p>
              {contact.email && <a className="email" href={`mailto:${contact.email}`}>{contact.email}</a>}
              {links.length > 0 && (
                <ul className="links">
                  {links.map((l) => (
                    <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
                  ))}
                </ul>
              )}
            </div>
            <ContactForm email={contact.email} />
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <p>{person.name}, {person.role}</p>
        <p>{contact.city ? `${contact.city}, India` : "India"}</p>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
