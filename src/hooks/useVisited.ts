import { useCallback, useEffect, useState } from 'react';
import { projects } from '../data/projects';

const KEY = 'vaishnavi-charted-islands-v1';
const VALID = new Set(projects.map((p) => p.id));

function load(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === 'string' && VALID.has(x));
  } catch {
    return [];
  }
}

/** Islands the visitor has landed on — persisted in localStorage. */
export function useVisited() {
  const [visited, setVisited] = useState<string[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(visited));
    } catch {
      /* private mode — tracking just won't persist */
    }
  }, [visited]);

  const mark = useCallback((id: string) => {
    setVisited((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const clear = useCallback(() => setVisited([]), []);

  return { visited, mark, clear };
}
