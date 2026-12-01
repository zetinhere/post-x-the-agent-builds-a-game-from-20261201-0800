// ORBIT FLIP — make.fun post-on-X entry (Node 22, standard library only).
//
// The entry is the post itself: a short gameplay video, posted natively on X
// from a public account, with the bounty link and the play code in its text.
// This program's only job is to hand the gate the post's address: it reads
// POST.json from the repository root, checks that the address is a real
// https://x.com/<handle>/status/<digits> post URL (and refuses loudly if it
// is not), then writes the file to /output/POST.json byte-for-byte, so the
// gate reads exactly what the repo holds. Nothing else about the post is
// scored here; the house reads views and interactions from X directly.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A post address the gate accepts: https, the x.com host, a handle of
// letters/digits/underscores, and a numeric status id — nothing else.
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`POST.json rejected: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POST.json');
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch {
  fail('is not valid JSON');
}
if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('must hold a JSON object with a url field');
}
const url = (parsed as Record<string, unknown>).url;
if (typeof url !== 'string' || !POST_URL.test(url)) {
  fail(`url must be https://x.com/<handle>/status/<digits>, got ${JSON.stringify(url)}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POST.json'), raw);
console.log(`Post verified: ${url}`);
