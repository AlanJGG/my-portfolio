import { projects } from '../data/projects';

export interface Activity { date: string; message: string; url: string; source: 'live' | 'build' | 'snapshot' }

const api = (repo: string) => `https://api.github.com/repos/${repo}/commits?per_page=1`;

export async function fetchLatest(repo: string, signal?: AbortSignal): Promise<Omit<Activity, 'source'> | null> {
  const res = await fetch(api(repo), { signal, headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) return null;
  const [c] = await res.json();
  if (!c?.commit) return null;
  return { date: c.commit.committer?.date ?? c.commit.author?.date, message: String(c.commit.message).split('\n')[0], url: c.html_url };
}

// Runs at build time. The GitHub Action rebuilds daily, so the baked-in values stay fresh
// even for visitors whose browser can't reach GitHub.
export async function buildActivity(): Promise<Record<string, Activity>> {
  const out: Record<string, Activity> = {};
  await Promise.all(
    projects.filter((p) => p.repo).map(async (p) => {
      try {
        const latest = await fetchLatest(p.repo!, AbortSignal.timeout(4000));
        if (latest) { out[p.slug] = { ...latest, source: 'build' }; return; }
      } catch { /* fall back to the snapshot */ }
      if (p.snapshot) out[p.slug] = { ...p.snapshot, source: 'snapshot' };
    }),
  );
  return out;
}

export function ago(iso: string, now: number) {
  const s = Math.max(0, (now - new Date(iso).getTime()) / 1000);
  const units: [number, string][] = [[31536000, 'y'], [2592000, 'mo'], [604800, 'w'], [86400, 'd'], [3600, 'h'], [60, 'm']];
  for (const [n, u] of units) if (s >= n) return `${Math.floor(s / n)}${u} ago`;
  return 'just now';
}

export const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
