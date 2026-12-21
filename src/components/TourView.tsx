import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { SeaChart } from './SeaChart';
import { IslandArt } from './IslandArt';

interface TourViewProps {
  visitedIds: string[];
  onMarkVisited: (id: string) => void;
  onOpenIsland: (id: string) => void;
  reducedMotion: boolean;
}

export function TourView({ visitedIds, onMarkVisited, onOpenIsland, reducedMotion }: TourViewProps) {
  const [activeId, setActiveId] = useState(projects[0].id);
  const stopRefs = useRef(new Map<string, HTMLElement>());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.island;
            if (id) {
              setActiveId(id);
              onMarkVisited(id);
            }
          }
        }
      },
      { rootMargin: '-42% 0px -42% 0px', threshold: 0 },
    );
    stopRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onMarkVisited]);

  const scrollTo = (id: string) => {
    document.getElementById(`tour-${id}`)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
  };

  const visited = new Set(visitedIds);

  return (
    <div className="tour-layout">
      <div className="tour-map-wrap">
        <SeaChart
          selectedId={activeId}
          visitedIds={visitedIds}
          onSelect={onOpenIsland}
          interactive={false}
          reducedMotion={reducedMotion}
          focusSignal={0}
        />
        <nav className="tour-progress" aria-label="Tour progress">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={`${p.id === activeId ? 'is-now' : ''}${visited.has(p.id) ? ' is-seen' : ''}`}
              onClick={() => scrollTo(p.id)}
              aria-label={`Go to island ${i + 1}: ${p.name}`}
              aria-current={p.id === activeId ? 'true' : undefined}
            >
              {visited.has(p.id) && p.id !== activeId ? '✓' : i + 1}
            </button>
          ))}
        </nav>
      </div>

      <ol className="tour-stops">
        {projects.map((p, i) => {
          const isHome = p.id === 'home';
          const next = projects[(i + 1) % projects.length];
          return (
            <li
              key={p.id}
              id={`tour-${p.id}`}
              data-island={p.id}
              ref={(el) => {
                if (el) stopRefs.current.set(p.id, el);
                else stopRefs.current.delete(p.id);
              }}
              className={`tour-stop${p.id === activeId ? ' is-now' : ''}`}
            >
              <article className="stop-card" style={{ '--accent': p.accent } as React.CSSProperties} aria-label={`${p.name} tour stop`}>
                <div className="stop-art" aria-hidden="true">
                  <IslandArt kind={p.art} title={p.name} />
                </div>
                <p className="stop-count">
                  ISLAND {i + 1} OF {projects.length} · {p.coast.toUpperCase()}
                </p>
                <h2>{p.name}</h2>
                <p className="card-motto">{p.motto}</p>
                <p className="card-desc">{p.description}</p>

                <ul className="card-highlights">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <ul className="chip-row" aria-label={`${p.name} tech stack`}>
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>

                {isHome && (
                  <ul className="stop-home-list">
                    {profile.education.map((e) => (
                      <li key={e.title}>
                        <b>{e.title}</b>
                        <span>
                          {e.place} · {e.period} · {e.note}
                        </span>
                      </li>
                    ))}
                    {profile.certifications.map((c) => (
                      <li key={c.title}>
                        <b>{c.title}</b>
                        <span>{c.note}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="card-links">
                  <button type="button" className="btn btn-primary" onClick={() => onOpenIsland(p.id)}>
                    Land on the chart →
                  </button>
                  {p.links.github && (
                    <a className="btn" href={p.links.github} target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                  )}
                  {p.links.demo && (
                    <a
                      className="btn"
                      href={p.links.demo}
                      {...(p.links.demo.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {p.links.demoLabel ?? 'Live demo'} ↗
                    </a>
                  )}
                </div>

                <button type="button" className="stop-next" onClick={() => scrollTo(i === projects.length - 1 ? projects[0].id : next.id)}>
                  {i === projects.length - 1 ? 'Sail the tour again ↑' : `Next: ${next.name} ↓`}
                </button>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
