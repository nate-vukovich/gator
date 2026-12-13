import { XMLParser } from 'fast-xml-parser';
import { parse } from 'date-fns';

import {
  getFeeds,
  getNextFeedToFetch,
  markFeedFetched,
} from './db/queries/feed.js';
import { createPost } from './db/queries/posts';
import type { Feed, User } from './db/schema';

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    items: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1000);
}

export async function printFeed(feed: Feed, user: User) {
  console.log('feed: ', feed);
  console.log('user: ', user);
}

export function parseFeedDate(raw: string | null | undefined): Date {
  if (!raw) return new Date(0);

  // 1. Try native parser (handles RFC 822, ISO 8601, most common formats)
  const native = new Date(raw);
  if (!isNaN(native.getTime())) return native;

  // 2. Fallback: try common non-standard formats
  const formats = [
    'MMMM D, YYYY', // "March 15, 2024"
    'DD MMM YYYY', // "15 Mar 2024"
    'YYYY-MM-DD', // "2024-03-15"
    'MM/DD/YYYY', // "03/15/2024"
  ];

  for (const fmt of formats) {
    const parsed = parse(raw, fmt, new Date());
    if (!isNaN(parsed.getTime())) return parsed;
  }

  return new Date(0); // give up — epoch
}

export async function fetchFeed(feedUrl: string): Promise<RSSFeed> {
  const rssResponse = await fetch(feedUrl, {
    headers: {
      'User-Agent': 'gator',
    },
  });

  const XMLdata = await rssResponse.text();

  const parser = new XMLParser({ processEntities: false });
  const jObj = parser.parse(XMLdata);
  const channel = jObj.rss.channel;

  console.log('channel: ', channel);

  if (!channel) {
    throw new Error('Error RSS feed');
  }

  const { title, link, description } = channel;

  if (!title || !link || !description) {
    throw new Error('Error RSS feed');
  }

  const items: RSSItem[] = [];

  if (Array.isArray(channel.item)) {
    channel.item.forEach((item: RSSItem) => {
      if (!item.title || !item.link || !item.description || !item.pubDate) {
        console.log('invalid item');
      } else {
        items.push({
          title: item.title,
          link: item.link,
          description: item.description,
          pubDate: item.pubDate,
        });
      }
    });
  }

  return {
    channel: {
      title,
      link,
      description,
      items,
    },
  };
}

export async function feedsHandler() {
  const feeds = await getFeeds();

  console.log('feeds: ', feeds);
}

export async function scrapeFeeds() {
  const feed = await getNextFeedToFetch();

  if (!feed.url) {
    console.log('No feeds to fetch.');
    return;
  }

  const rssFeed = await fetchFeed(feed.url);

  console.log(`\n--- ${rssFeed.channel.title} ---`);
  console.log('rssFeed:', rssFeed);

  await markFeedFetched(feed.id);

  for (const item of rssFeed.channel.items) {
    const parsedPost = {
      title: item.title,
      description: stripHtml(item.description),
      published_at: parseFeedDate(item.pubDate),
      feed_id: feed.id,
      url: item.link,
    };

    await createPost(parsedPost);

    console.log(`  ${item.title}`);
  }
}

export function parseDuration(durationStr: string): number {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const match = durationStr.match(regex);

  if (!match) {
    throw new Error(`Invalid duration: ${durationStr}`);
  }

  const [, amount, unit] = match;
  const value = parseInt(amount, 10);

  switch (unit) {
    case 'ms':
      return value;
    case 's':
      return value * 1000;
    case 'm':
      return value * 60 * 1000;
    case 'h':
      return value * 60 * 60 * 1000;
    default:
      throw new Error(`Invalid duration unit: ${unit}`);
  }
}
