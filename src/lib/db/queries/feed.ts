import { eq, sql } from 'drizzle-orm';
import { db } from '../index.js';
import { feeds, users } from '../schema.js';

export async function getFeeds() {
  try {
    return db
      .select({
        name: feeds.name,
        url: feeds.url,
        username: users.name,
      })
      .from(feeds)
      .innerJoin(users, eq(feeds.user_id, users.id));
  } catch (err) {
    console.error('Error getting feeds:', err);
  }
}

export async function getFeedByUrl(url: string) {
  const [feed] = await db.select().from(feeds).where(eq(feeds.url, url));

  return feed;
}

export async function markFeedFetched(feedId: string) {
  await db
    .update(feeds)
    .set({ last_fetched_at: new Date() })
    .where(eq(feeds.id, feedId));
}

export const getNextFeedToFetch = async () => {
  const result = await db
    .select({ url: feeds.url })
    .from(feeds)
    .orderBy(sql`last_fetched_at IS NULL, last_fetched_at asc nulls first`)
    .limit(1);

  return result[0];
};
