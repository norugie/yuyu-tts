// Voice-quality summary: averages the scores in ratings.csv per candidate and per short-phrase variant.
// Run: npm run eval:voices            (reads evals/voice-quality/ratings.csv)
//      npm run eval:voices -- my.csv  (another file)
import { readFile } from 'node:fs/promises';
import { parseCsv, toRatings, summarize, type Summary } from './ratings.ts';

const TARGET_CLARITY = 4; // target: chosen presets average ≥ 4 on clarity.

const show = (n: number | undefined) => (n === undefined ? '  -  ' : n.toFixed(2).padStart(5));

function print(title: string, rows: Summary[]): void {
  console.log(`\n${title}`);
  console.log('  ' + 'name'.padEnd(26) + '   n  clarity   cute');
  for (const r of rows) {
    const flag = r.clarity !== undefined && r.clarity >= TARGET_CLARITY ? '  ✓' : '';
    console.log('  ' + r.key.padEnd(26) + String(r.n).padStart(4) + '   ' + show(r.clarity) + '  ' + show(r.cute) + flag);
  }
}

const path = process.argv[2] ?? 'evals/voice-quality/ratings.csv';
try {
  const ratings = toRatings(parseCsv(await readFile(path, 'utf8')));
  if (ratings.length === 0) {
    console.log(`No scores in ${path} yet. Fill in clarity_1to5 / cute_1to5 and rerun.`);
  } else {
    print(`Per candidate (✓ = clarity ≥ ${TARGET_CLARITY}, the target)`, summarize(ratings));
    // Only compare variants on short phrases, i.e. clips that have -exclaim/-period siblings.
    const base = (clip: string) => clip.replace(/-(exclaim|period)$/, '');
    const shortBases = new Set(ratings.filter((r) => r.variant !== 'plain').map((r) => `${r.candidate}/${base(r.clip)}`));
    const short = ratings.filter((r) => shortBases.has(`${r.candidate}/${base(r.clip)}`));
    if (short.length > 0) print('Short phrases by variant (does "!" or "." help?)', summarize(short, (r) => `${r.candidate} / ${r.variant}`).sort((a, b) => a.key.localeCompare(b.key)));
    print('Per rater', summarize(ratings, (r) => r.rater || '(no name)'));
  }
} catch (err) {
  console.error(`${path}: ${(err as Error).message}`);
  process.exitCode = 1;
}
