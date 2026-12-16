import { useEffect, useRef, useState } from 'react';
import type { Flow, Hop } from '../data/projects';

// Flattens the steps so each hop has an index; side-by-side hops share a step.
function indexHops(flow: Flow) {
  let i = 0;
  return flow.steps.map((step) => (Array.isArray(step) ? step : [step]).map((hop) => ({ hop, i: i++ })));
}

export default function ArchFlow({ flows }: { flows: Flow[] }) {
  const [f, setF] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const flow = flows[f];
  const steps = indexHops(flow);
  const total = steps.flat().length;
  const all = steps.flat().map((x) => x.hop);
  // While tracing, every hop in the same step lights up together.
  const stepOf = (i: number) => steps.findIndex((s) => s.some((x) => x.i === i));
  const activeStep = active === null ? -1 : stepOf(active);

  useEffect(() => () => window.clearInterval(timer.current), []);
  useEffect(() => { window.clearInterval(timer.current); setRunning(false); setActive(null); }, [f, flows]);

  const trace = () => {
    window.clearInterval(timer.current);
    setRunning(true);
    let s = 0;
    setActive(steps[0][0].i);
    timer.current = window.setInterval(() => {
      s += 1;
      if (s >= steps.length) { window.clearInterval(timer.current); setRunning(false); return; }
      setActive(steps[s][0].i);
    }, 1100);
  };

  const note: Hop | null = active === null ? null : all[active];
  const noteText = active === null
    ? 'Press the button to follow it hop by hop, or pick any box.'
    : steps[activeStep].length > 1 && running
      ? steps[activeStep].map((x) => x.hop.note).join(' ')
      : note!.note;

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-mist p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">How it works</span>
        {flows.length > 1 && (
          <div role="group" aria-label="Choose a flow" className="ml-auto flex gap-1 rounded-lg bg-white p-1">
            {flows.map((x, i) => (
              <button
                key={x.name}
                onClick={() => setF(i)}
                aria-pressed={i === f}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 text-[13px] font-semibold ${i === f ? 'bg-ink text-white' : 'text-ink hover:bg-mist'}`}
              >
                {x.name.replace('Trace a ', '')}
              </button>
            ))}
          </div>
        )}
      </div>

      <ol className="m-0 flex list-none flex-col items-stretch p-0" aria-label={flow.name}>
        {steps.map((step, si) => (
          <li key={si} className="flex flex-col items-center">
            {si > 0 && (
              <span aria-hidden className="relative block h-5 w-0.5 bg-ink" style={{ ['--wire' as string]: '20px' }}>
                {activeStep === si && <span className="packet absolute left-1/2 top-0 -ml-[3px] h-1.5 w-1.5 rounded-full bg-accent" style={{ animationIterationCount: 1, animationDuration: '0.5s' }} />}
              </span>
            )}
            <div className="grid w-full gap-2" style={{ gridTemplateColumns: `repeat(${step.length}, minmax(0, 1fr))` }}>
              {step.map(({ hop, i }) => {
                const on = activeStep === si && (running || active === i);
                const done = activeStep > si;
                return (
                  <button
                    key={hop.name}
                    onClick={() => { window.clearInterval(timer.current); setRunning(false); setActive(i); }}
                    aria-pressed={active === i}
                    className={[
                      'flex cursor-pointer items-baseline justify-between gap-2 rounded-lg border-[1.5px] px-3 py-2 text-left transition-colors',
                      on ? 'border-accent bg-accent text-white' : done ? 'border-accent bg-white' : 'border-line bg-white hover:border-accent',
                    ].join(' ')}
                  >
                    <span className="text-[14px] font-semibold leading-tight">{hop.name}</span>
                    <span className={`text-[12px] ${on ? 'text-[#d6ecea]' : 'text-muted'}`}>{hop.sub}</span>
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      <p aria-live="polite" className="m-0 min-h-[3em] text-[14px] leading-snug text-ink-2">{noteText}</p>

      <button
        onClick={trace}
        disabled={running}
        className="cursor-pointer self-start rounded-lg border-[1.5px] border-ink px-3.5 py-2 text-[14px] font-semibold hover:bg-white disabled:cursor-default disabled:opacity-60"
      >
        {running ? 'Tracing…' : `▶ ${flow.name}`}
      </button>
      <span className="sr-only">{total} components in this flow.</span>
    </div>
  );
}
