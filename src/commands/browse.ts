import { getPostsForUser } from '../lib/db/queries/posts';
import type { User } from '../lib/db/schema';

export async function browseHandler(
  cmdName: string,
  user: User,
  ...rest: string[]
) {
  const [limit] = rest;

  const limitNum = parseInt(limit) || 2;

  if (isNaN(limitNum)) {
    throw new Error(`Invalid limit: ${limit}`);
  }

  const userPosts = await getPostsForUser(user, limitNum);

  console.log('userPosts: ', userPosts);
}
