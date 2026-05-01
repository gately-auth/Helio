/**
 * Typed D1 query helpers
 */

export async function dbGet<T>(
  db: D1Database,
  query: string,
  params: unknown[] = []
): Promise<T | null> {
  const result = await db.prepare(query).bind(...params).first<T>();
  return result ?? null;
}

export async function dbAll<T>(
  db: D1Database,
  query: string,
  params: unknown[] = []
): Promise<T[]> {
  const result = await db.prepare(query).bind(...params).all<T>();
  return result.results;
}

export async function dbRun(
  db: D1Database,
  query: string,
  params: unknown[] = []
): Promise<D1Result> {
  return db.prepare(query).bind(...params).run();
}

/** Generate a random account number */
export function generateAccountNumber(): string {
  return Array.from({ length: 16 }, () => Math.floor(Math.random() * 10)).join('');
}
