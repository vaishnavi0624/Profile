import { useEffect, useRef } from 'react';
import { projects } from '../data/projects';
import { IslandArt } from './IslandArt';

interface VoyageLogProps {
  visitedIds: string[];
  onClose: () => void;
  onOpenIsland: (id: string) => void;
}

/** The captain's log: which islands have been charted, and which remain. */
export function VoyageLog({ visitedIds, onClose, onOpenIsland }: VoyageLogProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const visited = new Set(visitedIds);
  const pct = Math.round((visitedIds.length / projects.length) * 100);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="log-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section className="voyage-log" role="dialog" aria-modal="true" aria-label="Voyage log">
        <button ref={closeRef} type="button" className="card-close" onClick={onClose} aria-label="Close voyage log">
          ×
        </button>
        <p className="eyebrow">Captain&rsquo;s voyage log</p>
        <h2>{visitedIds.length === projects.length ? 'Full chart discovered!' : 'Islands charted so far'}</h2>
        <p className="log-sub">
          {visitedIds.length} of {projects.length} islands landed on ({pct}%). Stamps are kept in this browser — sail back
          any time.
        </p>
        <div className="log-progress" role="progressbar" aria-valuenow={visitedIds.length} aria-valuemin={0} aria-valuemax={projects.length} aria-label="Islands charted">
          <i style={{ width: `${pct}%` }} />
        </div>

        <div className="log-rows">
          {projects.map((p) => {
            const done = visited.has(p.id);
            return (
              <button
                key={p.id}
                type="button"
                className={`log-row${done ? ' is-charted' : ''}`}
                style={{ '--accent': p.accent } as React.CSSProperties}
                onClick={() => onOpenIsland(p.id)}
                aria-label={`${done ? 'Charted: ' : 'Not yet charted: '}${p.name}. Land on the chart.`}
              >
                <span className="log-art">
                  <IslandArt kind={p.art} title={p.name} />
                </span>
                <span>
                  <b>{p.name}</b>
                  <span className="log-motto">{p.motto}</span>
                </span>
                <span className="log-status">{done ? 'CHARTED ✓' : 'UNSAILED'}</span>
              </button>
            );
          })}
        </div>

        <div className="log-foot">
          <p>{visitedIds.length === projects.length ? 'Every island stamped — welcome ashore, captain. ⚓' : 'Pick an unsailed island to set course.'}</p>
          <button type="button" className="btn btn-ink btn-small" onClick={onClose}>
            Back to the chart
          </button>
        </div>
      </section>
    </div>
  );
}
