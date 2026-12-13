import fs from 'fs';
import os from 'os';
import path from 'path';

export type Config = {
  dbUrl?: string;
  currentUserName?: string;
};

function getConfigFilePath(): string {
  return path.join(os.homedir(), `.gatorconfig.json`);
}

function writeConfig(cfg: Config): void {
  fs.writeFileSync(
    getConfigFilePath(),

    JSON.stringify(
      { db_url: cfg.dbUrl, current_user_name: cfg.currentUserName },
      null,
      2
    )
  );
}

function validateConfig(rawConfig: {
  db_url: string;
  current_user_name: string;
}): Config {
  if (typeof rawConfig !== 'object' || rawConfig === null) {
    throw new Error('Config must be an object');
  }

  if (typeof rawConfig.db_url !== 'string' || rawConfig.db_url.length === 0) {
    throw new Error('config.dbUrl must be a non empty string');
  }

  if (
    typeof rawConfig.current_user_name !== 'string' ||
    rawConfig.current_user_name.length === 0
  ) {
    throw new Error('config.currentUserName must be a non empty string');
  }

  return {
    dbUrl: rawConfig.db_url ?? '',
    currentUserName: rawConfig.current_user_name ?? '',
  };
}

export function setUser(config: Config): void {
  writeConfig(config);
}

export function readConfig(): Config {
  const file = fs.readFileSync(getConfigFilePath(), { encoding: 'utf8' });

  return validateConfig(JSON.parse(file));
}
