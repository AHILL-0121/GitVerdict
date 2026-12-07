import type { RoastSession } from '@/types';
import { redis } from './redis';

const TTL_SECONDS = 60 * 60 * 24 * 30;

/** Returns true when stored, so the share link will work for other people. */
export async function saveSession(session: RoastSession): Promise<boolean> {
  const value = JSON.stringify({ ...session, shared: true });
  return (await redis('SET', `gv:${session.id}`, value, 'EX', TTL_SECONDS)) === 'OK';
}

export async function getSession(id: string): Promise<RoastSession | null> {
  if (!/^[\w.-]{1,170}$/.test(id)) return null;
  const raw = await redis<string>('GET', `gv:${id}`);
  return raw ? (JSON.parse(raw) as RoastSession) : null;
}
