const buckets = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(identifier: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const current = buckets.get(identifier);

  if (!current || current.resetAt <= now) {
    buckets.set(identifier, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (current.count >= limit) {
    return true;
  }

  current.count += 1;
  return false;
}
