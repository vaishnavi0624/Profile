import { useEffect, useState } from 'react';
import { coasts, projects } from '../data/projects';
import { profile } from '../data/profile';
import { IslandArt } from './IslandArt';

interface IndexViewProps {
  visitedIds: string[];
  onOpenIsland: (id: string) => void;
  onClearVisited: () => void;
}

export function IndexView({ visitedIds, onOpenIsland, onClearVisited }: IndexViewProps) {
  const [copied, setCopied] = useState(false);
  const visited = new Set(visitedIds);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <header className="index-hero">
        <div className="index-avatar" role="img" aria-label={`${profile.name}'s illustrated home island`}>
          <IslandArt kind="home" title="Home Island" />
        </div>
        <div>
          <p className="eyebrow">Six builds · one maker · est. by sail</p>
          <h1>{profile.name}</h1>
          <p className="serif-i">{profile.role}</p>
          <p>{profile.summary}</p>
          <div className="index-focus">
            <ul className="chip-row" style={{ margin: 0 }} aria-label="Focus areas">
              {profile.focusAreas.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {coasts.map((coast) => {
        const items = projects.filter((p) => p.coast === coast);
        if (items.length === 0) return null;
        return (
          <section key={coast} className="coast-group" aria-label={coast}>
            <h3>
              <span aria-hidden="true">⚓</span> {coast}
            </h3>
            <div className="coast-islands">
              {items.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="index-row"
                  style={{ '--accent': p.accent } as React.CSSProperties}
                  onClick={() => onOpenIsland(p.id)}
                  aria-label={`Land on the chart at ${p.name}`}
                >
                  <span className="row-art">
                    <IslandArt kind={p.art} title={p.name} />
                  </span>
                  <span>
                    <span className="row-title">{p.name}</span>
                    <span className="row-motto" style={{ display: 'block' }}>
                      {p.motto}
                    </span>
                    <span className="row-desc" style={{ display: 'block' }}>
                      {p.shortLine}
                    </span>
                  </span>
                  <span className="row-arrow" aria-hidden="true">
                    →
                  </span>
                  {visited.has(p.id) && <span className="row-stamp">CHARTED ✓</span>}
                </button>
              ))}
            </div>
          </section>
        );
      })}

      <section className="coast-group" aria-label="Skills and tools">
        <h3>
          <span aria-hidden="true">🧭</span> Provisions — skills &amp; tools
        </h3>
        <div className="skills-grid">
          {profile.skills.map((g) => (
            <div key={g.group} className="skill-group">
              <h4>{g.group}</h4>
              <ul className="chip-row" style={{ marginBottom: 10 }}>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="coast-group" aria-label="Education and certifications">
        <h3>
          <span aria-hidden="true">✦</span> Logbook — learning &amp; honours
        </h3>
        <div className="skills-grid">
          <div className="skill-group">
            <h4>Education</h4>
            <ul className="stop-home-list">
              {profile.education.map((e) => (
                <li key={e.title}>
                  <b>{e.title}</b>
                  <span>
                    {e.place} · {e.period} · {e.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="skill-group">
            <h4>Certifications &amp; honours</h4>
            <ul className="stop-home-list">
              {profile.certifications.map((c) => (
                <li key={c.title}>
                  <b>{c.title}</b>
                  <span>{c.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="contact-card" aria-label="Contact">
        <div>
          <h3>Send a message in a bottle</h3>
          <p>
            {profile.email} · {profile.location}
          </p>
        </div>
        <div className="contact-actions">
          <button type="button" className="btn btn-ink" onClick={copyEmail}>
            {copied ? 'Email copied ✓' : 'Copy email'}
          </button>
          <a className="btn" href={`mailto:${profile.email}`}>
            Write an email
          </a>
          <a className="btn" href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a className="btn" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a className="btn btn-primary" href={profile.resumeUrl}>
            Résumé (PDF)
          </a>
        </div>
      </section>

      <footer className="index-footer">
        <p>
          Drawn live in your browser as hand-written SVG — no photos, no 3D models. Every island&apos;s headline number names
          its source in small print. Built with React · Data lives in <span className="mono">src/data/</span>
        </p>
        {visitedIds.length > 0 && (
          <button type="button" className="clear-stamps" onClick={onClearVisited}>
            Clear charted stamps ({visitedIds.length}/{projects.length})
          </button>
        )}
      </footer>
    </div>
  );
}
