import type { RoastSession } from '@/types';

export function remember(session: RoastSession) {
  try {
    localStorage.setItem(`gv:${session.id}`, JSON.stringify(session));
    sessionStorage.setItem('gv:last', session.id);
  } catch {
    // storage blocked: results will not survive a refresh
  }
}

export function recall(id: string | null): RoastSession | null {
  try {
    const raw = id && localStorage.getItem(`gv:${id}`);
    return raw ? (JSON.parse(raw) as RoastSession) : null;
  } catch {
    return null;
  }
}

export const lastId = () => {
  try { return sessionStorage.getItem('gv:last'); } catch { return null; }
};
