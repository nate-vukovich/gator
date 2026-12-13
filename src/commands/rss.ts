import { fetchFeed } from '../lib/rss-feed.js';

export async function rssHandler() {
  const parsedFeed = await fetchFeed('https://www.wagslane.dev/index.xml');

  console.log(JSON.stringify(parsedFeed));
}

export async function addFeedHandler(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error('Argument missing: <feed-url>');
  }

  const parsedFeed = await fetchFeed(args[0]);

  console.log(JSON.stringify(parsedFeed));
}
