import { readConfig } from '../config.js';
import { getUser } from '../lib/db/queries/users.js';
import { getFeedFollowsForUser } from '../lib/db/queries/feedFollows.js';

export async function handlerFollowing() {
  const currentUsername = readConfig().currentUserName;

  if (!currentUsername) {
    console.log('You are not logged in.');
    return;
  }

  const user = await getUser(currentUsername);

  const follows = await getFeedFollowsForUser(user.id);

  if (follows.length === 0) {
    console.log('You are not following any feeds.');
    return;
  }

  console.log(`Feeds followed by ${user.name}:`);
  for (const follow of follows) {
    console.log(`* ${follow.feedName}`);
  }
}
