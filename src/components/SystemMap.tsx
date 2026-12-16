import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { projects, statusStyle, type Project } from '../data/projects';
import { ago, fetchLatest, shortDate, type Activity } from '../data/github';
import ArchFlow from './ArchFlow';

const CACHE = 'gh-activity-v1';

function StatusPill({ p, onDark = false }: { p: Project; onDark?: boolean }) {
  const s = statusStyle[p.status];
  return (
    <span className="flex items-center gap-1.5 text-[13px]" style={{ color: onDark ? '#ffffff' : s.text }}>
      <span
        className="status-dot inline-block h-2 w-2 rounded-full"
        style={{ background: onDark ? '#b8f5d0' : s.dot, color: (onDark ? '#b8f5d0' : s.dot) + '66' }}
      />
      {p.statusLabel}
    </span>
  );
}

interface Props { preview?: boolean; activity?: Record<string, Activity> }

export default function SystemMap({ preview = false, activity: initial = {} }: Props) {
  const [selected, setSelected] = useState(1); // Fragments first: the strongest cloud story
  const [open, setOpen] = useState(false);
  const [activity, setActivity] = useState(initial);
  const [now, setNow] = useState<number | null>(null); // set after mount, so server and client HTML match

  // Refresh commit activity from GitHub in the visitor's browser (cached for 10 minutes).
  useEffect(() => {
    setNow(Date.now());
    const tick = window.setInterval(() => setNow(Date.now()), 60000);
    if (preview) return () => window.clearInterval(tick);
    try {
      const c = JSON.parse(sessionStorage.getItem(CACHE) ?? 'null');
      if (c && Date.now() - c.at < 600000) { setActivity((a) => ({ ...a, ...c.data })); return () => window.clearInterval(tick); }
    } catch { /* storage may be unavailable */ }
    const ctrl = new AbortController();
    Promise.all(
      projects.filter((p) => p.repo).map(async (p) => {
        const latest = await fetchLatest(p.repo!, ctrl.signal).catch(() => null);
        return latest ? ([p.slug, { ...latest, source: 'live' as const }] as const) : null;
      }),
    ).then((rows) => {
      const data = Object.fromEntries(rows.filter((r) => r !== null));
      if (!Object.keys(data).length) return;
      setActivity((a) => ({ ...a, ...data }));
      try { sessionStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), data })); } catch { /* ignore */ }
    });
    return () => { ctrl.abort(); window.clearInterval(tick); };
  }, [preview]);

  const when = (iso: string) => (now ? ago(iso, now) : shortDate(iso));
  const newest = Object.values(activity).sort((a, b) => b.date.localeCompare(a.date))[0];
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const panelHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const slug = window.location.hash.replace('#', '');
    const i = projects.findIndex((p) => p.slug === slug);
    if (i >= 0) setSelected(i);
  }, []);

  const select = (i: number, focusPanel = false) => {
    setSelected(i);
    setOpen(false);
    history.replaceState(null, '', `#${projects[i].slug}`);
    if (focusPanel) requestAnimationFrame(() => panelHeading.current?.focus());
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = projects.length;
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      select(next);
      buttons.current[next]?.focus();
    }
  };

  const p = projects[selected];
  const live = projects.filter((x) => x.status === 'live').length;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-7">
      {/* The map */}
      <div className="rounded-[20px] bg-mist p-5 sm:p-7 flex flex-col">
        <div className="flex flex-col items-center">
          <div className="flex flex-col items-center rounded-[14px] bg-ink px-6 py-3 text-white">
            <span className="font-display text-lg font-bold">alan-guzman / core</span>
            {newest && <span className="text-[12px] text-[#b8f5d0]">last commit {when(newest.date)}</span>}
          </div>
          {/* trunk */}
          <div className="relative h-7 w-0.5 bg-ink" style={{ ['--wire' as string]: '28px' }}>
            <span className="packet absolute left-1/2 top-0 -ml-[3px] h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
          {/* bus, desktop only */}
          <div className="relative hidden h-0.5 bg-ink md:block" style={{ width: `calc(${((projects.length - 1) / projects.length) * 100}% + 2px)` }}>
            <span className="packet-x absolute -top-[2px] h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="packet-x absolute -top-[2px] h-1.5 w-1.5 rounded-full bg-accent" style={{ animationDelay: '1.2s' }} />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Projects"
          aria-orientation="horizontal"
          className="relative mt-0 grid grid-cols-1 gap-2 border-l-2 border-ink pl-4 md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))] md:border-l-0 md:pl-0"
          style={{ ['--n' as string]: projects.length }}
        >
          {projects.map((proj, i) => {
            const isSel = i === selected;
            return (
              <div key={proj.slug} className="flex flex-col md:items-center">
                <div className="relative hidden h-7 w-0.5 bg-ink md:block" style={{ ['--wire' as string]: '28px' }}>
                  <span className="packet absolute left-1/2 top-0 -ml-[3px] h-1.5 w-1.5 rounded-full bg-accent" style={{ animationDelay: `${i * 0.3}s` }} />
                </div>
                <button
                  ref={(el) => { buttons.current[i] = el; }}
                  role="tab"
                  id={`tab-${proj.slug}`}
                  aria-selected={isSel}
                  aria-controls="service-panel"
                  tabIndex={isSel ? 0 : -1}
                  onClick={() => select(i, window.matchMedia('(max-width: 1023px)').matches)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={[
                    'flex w-full cursor-pointer flex-col gap-2 rounded-[14px] px-3 py-3 text-left transition',
                    'hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(11,93,99,0.18)]',
                    isSel
                      ? 'bg-accent text-white shadow-[0_6px_18px_rgba(11,93,99,0.25)]'
                      : proj.status === 'in-progress'
                        ? 'border-[1.5px] border-dashed border-[#9aa5a4] bg-white'
                        : 'border-[1.5px] border-line bg-white',
                  ].join(' ')}
                >
                  <span className="text-[15px] font-bold leading-tight">{proj.name}</span>
                  <StatusPill p={proj} onDark={isSel} />
                  <span className={`text-[13px] ${isSel ? 'text-[#d6ecea]' : 'text-muted'}`}>{proj.tag}</span>
                  {activity[proj.slug] && (
                    <span className={`font-mono text-[11px] ${isSel ? 'text-[#b8f5d0]' : 'text-accent'}`}>
                      ⎇ {when(activity[proj.slug].date)}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-line pt-3 text-[13px] text-muted lg:mt-auto">
          <span>
            Click a service, or use the arrow keys.{' '}
            {preview
              ? 'Commit times here are a snapshot; the published site reads them from GitHub on each visit.'
              : 'Commit times come from GitHub; statuses updated December 2026.'}
          </span>
          <span>{projects.length} services · {live} live</span>
        </div>
      </div>

      {/* The selected service */}
      <aside
        id="service-panel"
        role="tabpanel"
        aria-labelledby={`tab-${p.slug}`}
        aria-live="polite"
        className="flex min-h-0 flex-col gap-3.5 rounded-[20px] border-2 border-ink p-6"
      >
        <span className="text-sm font-semibold text-accent">Selected service</span>
        <h3 ref={panelHeading} tabIndex={-1} className="m-0 font-display text-[28px] font-bold leading-tight">
          {p.name}
        </h3>
        <StatusPill p={p} />
        <p className="m-0 text-[15px] leading-relaxed text-ink-2">{p.summary}</p>
        <dl className="m-0 flex flex-col gap-1.5 text-sm">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt className="inline font-semibold">{f.label} </dt>
              <dd className="inline m-0">{f.value}</dd>
            </div>
          ))}
          {activity[p.slug] && (
            <div>
              <dt className="inline font-semibold">Last commit </dt>
              <dd className="inline m-0">
                <a href={activity[p.slug].url} target="_blank" rel="noopener" className="text-accent hover:underline">
                  {activity[p.slug].message}
                </a>{' '}
                · {when(activity[p.slug].date)}
              </dd>
            </div>
          )}
        </dl>

        {p.flows && <ArchFlow key={p.slug} flows={p.flows} />}
        {preview && p.flowTodo && (
          <p className="m-0 rounded-lg bg-[#fff4d6] px-3 py-2 text-[13px] text-[#6b4a00]">Draft note, not on the real site: {p.flowTodo}</p>
        )}

        {open && p.sections.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-line pt-3">
            {p.sections.map((s) => (
              <section key={s.title}>
                <h4 className="m-0 text-sm font-semibold">{s.title}</h4>
                <p className="m-0 mt-1 text-sm leading-relaxed text-ink-2">{s.body}</p>
              </section>
            ))}
          </div>
        )}

        {preview && p.todo && (
          <p className="m-0 rounded-lg bg-[#fff4d6] px-3 py-2 text-[13px] text-[#6b4a00]">
            Draft note, not on the real site: {p.todo}
          </p>
        )}

        <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
          {p.sections.length > 0 && (
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="cursor-pointer rounded-lg bg-accent px-4.5 py-3 text-[15px] font-semibold text-white hover:bg-accent-dark"
            >
              {open ? 'Hide case study' : 'Read case study'}
            </button>
          )}
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener"
              className="rounded-lg border-[1.5px] border-ink px-4.5 py-[11px] text-[15px] font-semibold text-ink hover:bg-mist"
            >
              {l.label}
            </a>
          ))}
        </div>
      </aside>
    </div>
  );
}
