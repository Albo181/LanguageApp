const bucket = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(key: string, limit = 10, windowMs = 60000) {
  const now = Date.now();
  const entry = bucket.get(key);

  if (!entry || now > entry.resetAt) {
    bucket.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (entry.count >= limit) return true;
  entry.count += 1;
  bucket.set(key, entry);
  return false;
}
