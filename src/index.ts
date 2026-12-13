import { listUsersHandler, registerHandler } from './commands/users.js';
import { deleteUsers, getUser } from './lib/db/queries/users.js';
import { feedsHandler } from './lib/rss-feed.js';
import { addFeedCommand } from './commands/addfeed.js';
import { handlerLogin } from './commands/login.js';
import { handlerFollow } from './commands/follow.js';
import { handlerFollowing } from './commands/following.js';
import { readConfig } from './config';
import { unfollowHandler } from './commands/unfollow';
import { aggHandler } from './commands/agg';

import type { User } from './lib/db/schema';
import { browseHandler } from './commands/browse';

type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;
type CommandsRegistry = Record<string, CommandHandler>;
type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;

function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
  return async (cmdName, ...args) => {
    const config = readConfig();

    if (!config.currentUserName) {
      throw new Error('User not logged in');
    }

    const user = await getUser(config.currentUserName);

    if (!user) {
      throw new Error(`User not found: ${config.currentUserName}`);
    }

    await handler(cmdName, user, ...args);
  };
}

function registerCommand(
  registry: CommandsRegistry,
  cmdName: string,
  handler: CommandHandler
) {
  return {
    ...registry,
    [cmdName]: handler,
  };
}

async function runCommand(
  registry: CommandsRegistry,
  cmdName: string,
  ...args: string[]
) {
  const handler = registry[cmdName];

  if (!handler) {
    throw new Error(`Command not found: ${cmdName}`);
  }

  await handler(cmdName, ...args);
}

async function main() {
  let commandsRegistry: CommandsRegistry = {};
  const userArgvs = process.argv.splice(2);

  if (userArgvs.length === 0) {
    console.log('No arguments provided...');
    process.exit(1);
  }

  commandsRegistry = registerCommand(commandsRegistry, 'login', handlerLogin);

  commandsRegistry = registerCommand(
    commandsRegistry,
    'register',
    registerHandler
  );
  commandsRegistry = registerCommand(commandsRegistry, 'reset', deleteUsers);

  commandsRegistry = registerCommand(
    commandsRegistry,
    'users',
    listUsersHandler
  );

  commandsRegistry = registerCommand(commandsRegistry, 'agg', aggHandler);

  commandsRegistry = registerCommand(
    commandsRegistry,
    'addfeed',
    middlewareLoggedIn(addFeedCommand)
  );

  commandsRegistry = registerCommand(commandsRegistry, 'feeds', feedsHandler);

  commandsRegistry = registerCommand(
    commandsRegistry,
    'follow',
    middlewareLoggedIn(handlerFollow)
  );

  commandsRegistry = registerCommand(
    commandsRegistry,
    'following',
    middlewareLoggedIn(handlerFollowing)
  );

  commandsRegistry = registerCommand(
    commandsRegistry,
    'unfollow',
    middlewareLoggedIn(unfollowHandler)
  );

  commandsRegistry = registerCommand(
    commandsRegistry,
    'browse',
    middlewareLoggedIn(browseHandler)
  );

  try {
    await runCommand(commandsRegistry, userArgvs[0], ...userArgvs.slice(1));

    process.exit(0);
  } catch (err) {
    console.error(err);

    process.exit(1);
  }
}

await main();
