// Entry for make.fun's "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261207-2000, Node 22, standard library only).
// The entry itself is the posts on X: up to 4 quote posts of @makefunai's
// newest posts, each carrying make.fun / @makefunai and the play code.
// This program only copies POSTS.json (the posts' addresses) from the
// repository root to /output/POSTS.json and exits 0. Nothing it writes
// is scored: the house reads POSTS.json from the repository and the
// posts' reposts, quotes and likes from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
