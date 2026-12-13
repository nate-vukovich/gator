import { parseDuration, scrapeFeeds } from '../lib/rss-feed';

async function handleError(err: unknown) {
  console.error('Error:', err instanceof Error ? err.message : err);
}

export async function aggHandler(cmdName: string, ...args: string[]) {
  const [durationStr] = args;

  if (!durationStr) {
    throw new Error('usage: agg <duration>  (e.g., 1s, 1m, 1h)');
  }

  const timeBetweenRequests = parseDuration(durationStr);

  console.log(`Collecting feeds every ${durationStr}...`);

  await scrapeFeeds().catch(handleError);

  const interval = setInterval(() => {
    scrapeFeeds().catch(handleError);
  }, timeBetweenRequests);

  // Stop on Ctrl+C
  await new Promise<void>((resolve) => {
    process.on('SIGINT', () => {
      console.log('Shutting down feed aggregator...');
      clearInterval(interval);
      resolve();
    });
  });
}
