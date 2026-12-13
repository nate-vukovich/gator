import { drizzle } from 'drizzle-orm/postgres-js';
import { readConfig } from '../../config.js';

const config = readConfig();
const finalUrl = config.dbUrl ?? process.env.DATABASE_URL ?? '';

export const db = drizzle(finalUrl);
