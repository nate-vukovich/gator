import { db } from '../lib/db/index.js';
import { feeds, type User } from '../lib/db/schema.js';
import { createFeedFollow } from '../lib/db/queries/feedFollows.js';
import { printFeed } from '../lib/rss-feed.js';

export async function addFeedCommand(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  const [name, url] = args;

  console.log('args: ', args);

  if (!name || !url) {
    console.log('name and url are required');

    throw new Error('name and url are required');
  }

  const [newFeed] = await db
    .insert(feeds)
    .values({
      name: name,
      url: url,
      user_id: user.id,
    })
    .returning();

  const follow = await createFeedFollow(user.id, newFeed.id);

  await printFeed(newFeed, user);
  console.log(`${follow.userName} is now following ${follow.feedName}`);
}
