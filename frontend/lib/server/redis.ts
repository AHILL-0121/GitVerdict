// Minimal Upstash Redis REST client. Without credentials every call returns null.
export const hasRedis = () => !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);

export async function redis<T = unknown>(...command: Array<string | number>): Promise<T | null> {
  if (!hasRedis()) return null;
  try {
    const res = await fetch(process.env.UPSTASH_REDIS_REST_URL!, {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` },
      body: JSON.stringify(command),
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return ((await res.json()) as { result: T }).result;
  } catch (err) {
    console.error('[Redis]', err);
    return null;
  }
}
