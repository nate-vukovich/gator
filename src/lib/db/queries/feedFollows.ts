import { eq, and } from 'drizzle-orm';
import { db } from '../index';
import { feedFollows, feeds, users } from '../schema';

export async function createFeedFollow(userId: string, feedId: string) {
  return db.transaction(async (tx) => {
    const [inserted] = await tx
      .insert(feedFollows)
      .values({ user_id: userId, feed_id: feedId })
      .returning({ id: feedFollows.id });

    const [follow] = await tx
      .select({
        id: feedFollows.id,
        createdAt: feedFollows.createdAt,
        updatedAt: feedFollows.updatedAt,
        user_id: feedFollows.user_id,
        feed_id: feedFollows.feed_id,
        userName: users.name,
        feedName: feeds.name,
      })
      .from(feedFollows)
      .innerJoin(users, eq(feedFollows.user_id, users.id))
      .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
      .where(eq(feedFollows.id, inserted.id));

    return follow;
  });
}

export async function getFeedFollowsForUser(userId: string) {
  return db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAt: feedFollows.updatedAt,
      user_id: feedFollows.user_id,
      feed_id: feedFollows.feed_id,
      feedName: feeds.name,
      userName: users.name,
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
    .innerJoin(users, eq(feedFollows.user_id, users.id))
    .where(eq(feedFollows.user_id, userId));
}

export async function feedUnfollow(userId: string, feedId: string) {
  return db
    .delete(feedFollows)
    .where(
      and(eq(feedFollows.user_id, userId), eq(feedFollows.feed_id, feedId))
    );
}
