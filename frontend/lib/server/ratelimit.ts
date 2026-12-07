import { hasRedis, redis } from './redis';

// Fallback when Redis is not configured: per server instance only.
const memory = new Map<string, { count: number; resetAt: number }>();

export async function allow(request: Request, bucket: string, limit: number): Promise<boolean> {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const key = `rl:${bucket}:${ip}`;

  if (hasRedis()) {
    const windowKey = `${key}:${Math.floor(Date.now() / 60_000)}`;
    const count = await redis<number>('INCR', windowKey);
    if (count !== null) {
      if (count === 1) await redis('EXPIRE', windowKey, 60);
      return count <= limit;
    }
  }

  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || now > entry.resetAt) {
    memory.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  return ++entry.count <= limit;
}
