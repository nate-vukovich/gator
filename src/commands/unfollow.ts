import { feedUnfollow } from '../lib/db/queries/feedFollows';
import { getFeedByUrl } from '../lib/db/queries/feed';
import type { User } from '../lib/db/schema';

export async function unfollowHandler(
  cmdName: string,
  user: User,
  ...rest: string[]
) {
  const [feedUrl] = rest;

  if (!feedUrl) {
    throw new Error('Argument missing: <feed-url>');
  }

  const feedId = await getFeedByUrl(feedUrl);

  await feedUnfollow(user.id, feedId.id);
}
