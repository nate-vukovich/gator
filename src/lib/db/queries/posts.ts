import { db } from '../index';
import { type PostCreate, posts, type User } from '../schema';
import { desc } from 'drizzle-orm';

export async function createPost(post: PostCreate) {
  await db
    .insert(posts)
    .values(post)
    .onConflictDoNothing({ target: posts.url });
}

export async function getPostsForUser(user: User, limit: number) {
  return db.select().from(posts).orderBy(desc(posts.createdAt)).limit(limit);
}
