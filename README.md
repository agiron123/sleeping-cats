# Sleeping Cats 🐱💤

A gallery of cats who take naps very seriously. Built with Next.js 15 + React + TypeScript + Tailwind CSS v4.

## Stack

- **Web**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4
- **API**: Hono on Cloudflare Workers
- **DB**: Drizzle ORM + SQLite (local) / Neon Postgres (prod)

## Setup

```bash
pnpm install
pnpm dev        # starts web + api via turbo
```

## Project Structure

```
apps/
  web/          Next.js frontend
  api/          Hono backend
packages/
  db/           Drizzle ORM schema
```

## API

- `GET /api/health` — health check
