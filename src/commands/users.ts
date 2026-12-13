import { createUser, getUsers } from '../lib/db/queries/users.js';
import { readConfig, setUser } from '../config.js';

export async function registerHandler(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error('Argument missing: <userName>');
  }

  const newUser = await createUser(args[0]);

  if (newUser) {
    const configData = readConfig();

    setUser({ ...configData, currentUserName: newUser.name });
    console.log('User created and set: ', newUser.name);
  }
}

export async function listUsersHandler() {
  const users = await getUsers();
  const currUser = readConfig().currentUserName;

  if (users) {
    for (const userKey in users) {
      console.log(
        `${users[userKey].name}${users[userKey].name === currUser ? ' (current)' : ''}`
      );
    }
  }
}
