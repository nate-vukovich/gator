import { eq } from 'drizzle-orm';
import { db } from '../index.js';
import { users } from '../schema.js';

export async function createUser(name: string) {
  const [result] = await db.insert(users).values({ name: name }).returning();

  return result;
}

export async function getUser(name: string) {
  const [result] = await db.select().from(users).where(eq(users.name, name));

  return result;
}

export async function deleteUsers() {
  try {
    await db.delete(users);

    console.log('Users deleted');
  } catch (error) {
    console.error('Error deleting users:', error);
  }
}

export async function getUsers() {
  try {
    return await db.select().from(users);
  } catch (error) {
    console.error('Error getting users:', error);
  }
}
