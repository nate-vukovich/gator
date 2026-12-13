import { createFeedFollow } from '../lib/db/queries/feedFollows.js';
import { getFeedByUrl } from '../lib/db/queries/feed';
import type { User } from '../lib/db/schema';

export async function handlerFollow(
  cmdName: string,
  user: User,
  ...rest: string[]
) {
  const [url] = rest;

  if (!url) {
    throw new Error('usage: follow <url>');
  }

  const feed = await getFeedByUrl(url);

  if (!feed) {
    throw new Error(`no feed found with url ${url}`);
  }

  const follow = await createFeedFollow(user.id, feed.id);
  console.log(`${follow.userName} is now following ${follow.feedName}`);
}
