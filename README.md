# Gator

A CLI blog aggregator that fetches, deduplicates, and stores posts from RSS/Atom feeds into a PostgreSQL database.

## Prerequisites

- **Node.js** 24+ (LTS recommended)
- **PostgreSQL** 18+ running locally or accessible via connection string
- **npm** or **pnpm** (for package management) - when using pnpm check the correct usage

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create the config file
Create a configuration file at ~/.gator-config.json (home directory). This file works on all systems (Linux, macOS, Windows).

- Linux/macOS:
```bash
nano ~/.gator-config.json
```

- Windows (PowerShell):
```powershell
notepad $env:USERPROFILE\.gator-config.json
```

- Content for the config file:
```json
{
  "db_url": "postgresql://user:password@localhost:5432/gator",
  "current_user_name": ""
}
```

### 3. PostgreSQL Setup
- Have a PostgreSQL server running locally or accessible via connection string
- Set up the database schema:

```bash
npm run db:push
```

## Usage

### Available commands
| Command | Description |
|---|---|
| `npm start` | Run the aggregator — fetches all configured feeds and stores new posts |
| `npm run db:push` | Push the Drizzle schema to the database |
| `npm run db:generate` | Generate Drizzle migration files |
| `npm run start register <username> ` | Register a new user |
| `npm run start login <username>` | Log in as a user |
| `npm run start reset` | Delete all DB Data |
| `npm run start users` | List all users |
| `npm run start addfeed <feed-name> <feed-url>` | Add a new RSS/Atom feed |
| `npm run start feeds` | List all feeds |
| `npm run start follow <url>` | Follow a feed |
| `npm run start following` | List followed feeds |
| `npm run start unfollow <url>` | Unfollow a feed |
| `npm run start browse` | Browse posts from followed feeds |
| `npm run start agg <feed-name> <time_to_fetch>` | Run the aggregator manually |
