import { useEffect, useRef, useState } from 'react';
import { projectById, projects } from './data/projects';
import { profile } from './data/profile';
import { useVisited } from './hooks/useVisited';
import { useReducedMotion } from './hooks/useReducedMotion';
import { SeaChart } from './components/SeaChart';
import { LandingCard } from './components/LandingCard';
import { TourView } from './components/TourView';
import { IndexView } from './components/IndexView';
import { VoyageLog } from './components/VoyageLog';

type Mode = 'chart' | 'tour' | 'index';

function LogoCompass() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#1e2a4a" />
      <circle cx="20" cy="20" r="13" fill="none" stroke="#fbf6ea" strokeOpacity="0.4" strokeWidth="1.6" />
      <path d="M20 6.5 L22.6 17.4 L33.5 20 L22.6 22.6 L20 33.5 L17.4 22.6 L6.5 20 L17.4 17.4 Z" fill="#fbf6ea" />
      <path d="M20 6.5 L22.6 17.4 L20 20 L17.4 17.4 Z" fill="#e0582b" />
    </svg>
  );
}

const ICON_PATHS = {
  chart: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5.5 L9 3 L15 5.5 L21 3 V18.5 L15 21 L9 18.5 L3 21 Z M9 3 V18.5 M15 5.5 V21" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  ),
  tour: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <path d="M15.5 8.5 L13 13 L8.5 15.5 L11 11 Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  ),
  index: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 6h13M8 12h13M8 18h13" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="4" cy="6" r="1.4" fill="currentColor" />
      <circle cx="4" cy="12" r="1.4" fill="currentColor" />
      <circle cx="4" cy="18" r="1.4" fill="currentColor" />
    </svg>
  ),
  soundOff: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M16.5 9.5l5 5m0-5l-5 5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  ),
  soundOn: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  ),
};

export default function App() {
  const [mode, setMode] = useState<Mode>('chart');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusSignal, setFocusSignal] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [chartKey, setChartKey] = useState(0);
  const [toast, setToast] = useState(false);
  const [showLog, setShowLog] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const { visited, mark, clear } = useVisited();
  const reducedMotion = useReducedMotion();

  const selected = selectedId ? projectById(selectedId) : undefined;
  const complete = visited.length >= projects.length;

  /* celebrate a fully-charted map, once per crossing */
  const prevCountRef = useRef(visited.length);
  useEffect(() => {
    const prev = prevCountRef.current;
    prevCountRef.current = visited.length;
    if (prev < projects.length && visited.length >= projects.length) {
      setToast(true);
      const t = setTimeout(() => setToast(false), 5000);
      return () => clearTimeout(t);
    }
  }, [visited.length]);

  const landOn = (id: string) => {
    const active = document.activeElement as HTMLElement | null;
    if (active && !active.closest('.landing-card') && !active.closest('.voyage-log')) {
      lastFocusRef.current = active;
    }
    setSelectedId(id);
    mark(id);
    setFocusSignal((s) => s + 1);
    setShowIntro(false);
    setShowLog(false);
    setMode('chart');
  };

  const closeCard = () => {
    setSelectedId(null);
    requestAnimationFrame(() => lastFocusRef.current?.focus?.());
  };

  /* gentle generated ocean ambience — off until the visitor asks for it */
  const toggleSound = async () => {
    try {
      if (soundOn) {
        await audioRef.current?.ctx.suspend();
        setSoundOn(false);
        return;
      }
      if (!audioRef.current) {
        const AudioCtor =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtor();
        const len = 2 * ctx.sampleRate;
        const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 420;
        filter.Q.value = 0.4;
        const gain = ctx.createGain();
        gain.gain.value = 0.07;
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 0.09;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 0.025;
        lfo.connect(lfoGain).connect(gain.gain);
        src.connect(filter).connect(gain).connect(ctx.destination);
        src.start();
        lfo.start();
        audioRef.current = { ctx, gain };
      } else {
        await audioRef.current.ctx.resume();
      }
      setSoundOn(true);
    } catch {
      setSoundOn(false);
    }
  };

  useEffect(() => {
    return () => {
      audioRef.current?.ctx.close().catch(() => undefined);
    };
  }, []);

  const goHome = () => {
    setMode('chart');
    setSelectedId(null);
    setShowLog(false);
    setShowIntro(true);
    setChartKey((k) => k + 1); // remount the chart at fitting framing
  };

  /* Esc closes the landing card (the voyage log handles its own Esc) */
  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !showLog) closeCard();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId, showLog]);

  const changeMode = (m: Mode) => {
    setMode(m);
    if (m === 'chart') setChartKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const dockButton = (m: Mode, label: string) => (
    <button type="button" aria-pressed={mode === m} onClick={() => changeMode(m)}>
      {ICON_PATHS[m]}
      {label}
    </button>
  );

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to the chart
      </a>
      <header className="app-header">
        <button type="button" className="logo" onClick={goHome} aria-label="Vaishnavi Jadhav — back to the chart">
          <LogoCompass />
          <span className="logo-text">
            <b>Vaishnavi Jadhav</b>
            <span>AI/ML · full-stack builder</span>
          </span>
        </button>

        <div className="header-right">
          <button
            type="button"
            className="btn btn-small sound-btn"
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Turn ocean sound off' : 'Turn gentle ocean sound on'}
            title={soundOn ? 'Ocean sound on' : 'Ocean sound (off by default)'}
          >
            {soundOn ? ICON_PATHS.soundOn : ICON_PATHS.soundOff}
          </button>
          <button
            type="button"
            className={`tally-pill${complete ? ' is-complete' : ''}`}
            onClick={() => setShowLog(true)}
            aria-label={`Charted ${visited.length} of ${projects.length} islands. Open the voyage log.`}
          >
            ⚓ Charted{' '}
            <span key={visited.length} className="tally-count">
              {visited.length}/{projects.length}
            </span>
          </button>
          <a className="btn btn-small header-resume" href={profile.resumeUrl}>
            Résumé
          </a>
        </div>
      </header>

      <div className={`toast${toast ? ' on' : ''}`} role="status" aria-live="polite">
        Full chart discovered — all {projects.length} islands charted. Welcome ashore! ⚓
      </div>

      {showLog && <VoyageLog visitedIds={visited} onClose={() => setShowLog(false)} onOpenIsland={landOn} />}

      {mode === 'chart' && (
        <main id="main-content" tabIndex={-1} className="chart-stage">
          <SeaChart
            key={chartKey}
            selectedId={selectedId}
            visitedIds={visited}
            onSelect={landOn}
            interactive
            reducedMotion={reducedMotion}
            focusSignal={focusSignal}
          />

          {!selected && showIntro && (
            <section className="intro-card" aria-label="Introduction">
              <button type="button" className="card-close" onClick={() => setShowIntro(false)} aria-label="Dismiss introduction">
                ×
              </button>
              <p className="eyebrow">A hand-drawn sea chart</p>
              <h1>
                This is <span className="serif-i">Vaishnavi&rsquo;s</span> portfolio.
              </h1>
              <p className="intro-sub">
                <span className="serif-i">Six small builds, each on an island of its own.</span>
              </p>
              <p className="intro-body">
                {profile.githubBio} Sail between the islands — land on CodeSync, TrendzZz and friends to see what each one
                makes.
              </p>
              <div className="intro-actions">
                <button type="button" className="btn btn-primary" onClick={() => changeMode('tour')}>
                  Take the tour ↓
                </button>
                <button type="button" className="btn" onClick={() => changeMode('index')}>
                  See all six in a list
                </button>
              </div>
              <p className="intro-hint">Drag to sail · Scroll / pinch to zoom · Click an island to land there</p>
            </section>
          )}

          {selected && (
            <LandingCard
              key={selected.id}
              project={selected}
              visited={visited.includes(selected.id)}
              onClose={closeCard}
              onNavigate={landOn}
            />
          )}
        </main>
      )}

      {mode === 'tour' && (
        <main id="main-content" tabIndex={-1}>
          <TourView visitedIds={visited} onMarkVisited={mark} onOpenIsland={landOn} reducedMotion={reducedMotion} />
        </main>
      )}

      {mode === 'index' && (
        <main id="main-content" tabIndex={-1} className="page-index">
          <IndexView visitedIds={visited} onOpenIsland={landOn} onClearVisited={clear} />
        </main>
      )}

      <nav className="dock" aria-label="Chart, tour and index">
        {dockButton('chart', 'Chart')}
        {dockButton('tour', 'Tour')}
        {dockButton('index', 'Index')}
      </nav>
    </>
  );
}
