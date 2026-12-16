import type { Status } from '../types';

export const statusStyle: Record<Status, { dot: string; text: string }> = {
  live: { dot: '#16a34a', text: '#0a6b3b' },
  deploying: { dot: '#d97706', text: '#8a4b00' },
  demo: { dot: '#0b5d63', text: '#0b5d63' },
  'in-progress': { dot: '#9aa5a4', text: '#4a4f57' },
};
