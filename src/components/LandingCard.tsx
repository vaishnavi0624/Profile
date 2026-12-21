import type { Project } from '../data/projects';
import { neighbour, projects } from '../data/projects';
import { profile } from '../data/profile';

interface LandingCardProps {
  project: Project;
  visited: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function LandingCard({ project, visited, onClose, onNavigate }: LandingCardProps) {
  const index = projects.findIndex((p) => p.id === project.id);
  const prev = neighbour(project.id, -1);
  const next = neighbour(project.id, 1);
  const isHome = project.id === 'home';

  return (
    <article
      className="landing-card"
      role="dialog"
      aria-label={`${project.name} details`}
      style={{ '--accent': project.accent } as React.CSSProperties}
    >
      {visited && <span className="card-stamp">CHARTED ✓</span>}
      <button type="button" className="card-close" onClick={onClose} aria-label={`Close ${project.name} card`}>
        ×
      </button>

      <p className="eyebrow">
        {project.coast} · Island {index + 1} of {projects.length}
      </p>
      <h2>{project.name}</h2>
      <p className="card-motto">{project.motto}</p>
      <p className="card-desc">{project.description}</p>

      <ul className="card-highlights">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <ul className="chip-row" aria-label={`${project.name} tech stack`}>
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <figure className="card-stat">
        <b>{project.stat.value}</b>
        <span>{project.stat.label}</span>
        <figcaption>{project.stat.source}</figcaption>
      </figure>

      <div className="card-links">
        {project.links.demo && (
          <a
            className="btn btn-primary"
            href={project.links.demo}
            {...(project.links.demo.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            {project.links.demoLabel ?? 'Visit live demo'} →
          </a>
        )}
        {project.links.github && (
          <a className="btn" href={project.links.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        )}
        {isHome && (
          <>
            <a className="btn" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </>
        )}
      </div>

      {project.onRequest && (
        <p className="card-onrequest">
          Code &amp; live demo available <strong>on request</strong> —{' '}
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent(`${project.name} — code & demo request`)}`}>
            ask me by email
          </a>{' '}
          and I&apos;ll send a tour.
        </p>
      )}

      <nav className="card-nav" aria-label="Sail to another island">
        <button type="button" onClick={() => onNavigate(prev.id)}>
          ← {prev.mapLabel}
        </button>
        <span className="card-nav-count">
          {index + 1} / {projects.length}
        </span>
        <button type="button" onClick={() => onNavigate(next.id)}>
          {next.mapLabel} →
        </button>
      </nav>
    </article>
  );
}
