import { getUser } from '../lib/db/queries/users';
import { readConfig, setUser } from '../config';

export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error('Argument missing: <username>');
  }

  const existingUser = await getUser(args[0]);

  if (!existingUser) {
    throw new Error(`User not found: ${args[0]}`);
  } else {
    const oldConfig = readConfig();
    setUser({ ...oldConfig, currentUserName: existingUser.name });
  }
}
