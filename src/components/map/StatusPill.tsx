import type { Project } from '../../types';
import { statusStyle } from '../../lib/status';

export default function StatusPill({ p, onDark = false }: { p: Project; onDark?: boolean }) {
  const s = statusStyle[p.status];
  const dot = onDark ? '#b8f5d0' : s.dot;
  return (
    <span className="flex items-center gap-1.5 text-[13px]" style={{ color: onDark ? '#ffffff' : s.text }}>
      <span className="status-dot inline-block h-2 w-2 rounded-full" style={{ background: dot, color: dot + '66' }} />
      {p.statusLabel}
    </span>
  );
}
