// Minimal CSV parser: commas, double-quoted fields, "" inside quotes, \n or \r\n line ends.
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += ch;
  }
  if (field !== '' || row.length > 0) { row.push(field); rows.push(row); }
  return rows.filter((r) => !(r.length === 1 && r[0] === ''));
}

export type Rating = {
  candidate: string;
  clip: string;
  variant: string;
  clarity?: number;
  cute?: number;
  rater: string;
};

const score = (s: string | undefined): number | undefined => {
  if (s === undefined || s.trim() === '') return undefined;
  const n = Number(s);
  if (!Number.isFinite(n) || n < 1 || n > 5) throw new Error(`score must be 1–5, got "${s}"`);
  return n;
};

// Turns CSV rows (with header) into ratings. Rows with no scores at all are skipped (not rated yet).
export function toRatings(rows: string[][]): Rating[] {
  const [header, ...body] = rows;
  if (!header) return [];
  const col = (name: string) => {
    const i = header.indexOf(name);
    if (i === -1) throw new Error(`ratings CSV is missing the "${name}" column`);
    return i;
  };
  const c = { candidate: col('candidate'), clip: col('clip'), variant: col('variant'), clarity: col('clarity_1to5'), cute: col('cute_1to5'), rater: col('rater') };

  const out: Rating[] = [];
  for (const [lineNo, r] of body.entries()) {
    try {
      const clarity = score(r[c.clarity]);
      const cute = score(r[c.cute]);
      if (clarity === undefined && cute === undefined) continue;
      out.push({ candidate: r[c.candidate] ?? '', clip: r[c.clip] ?? '', variant: r[c.variant] ?? '', clarity, cute, rater: r[c.rater] ?? '' });
    } catch (err) {
      throw new Error(`row ${lineNo + 2}: ${(err as Error).message}`);
    }
  }
  return out;
}

export type Summary = { key: string; n: number; clarity: number | undefined; cute: number | undefined };

const mean = (xs: number[]): number | undefined => (xs.length === 0 ? undefined : xs.reduce((a, b) => a + b, 0) / xs.length);

// Average clarity and cuteness per group (by candidate, or by candidate + variant). Sorted by clarity, best first.
export function summarize(ratings: Rating[], keyOf: (r: Rating) => string = (r) => r.candidate): Summary[] {
  const groups = new Map<string, Rating[]>();
  for (const r of ratings) groups.set(keyOf(r), [...(groups.get(keyOf(r)) ?? []), r]);
  return [...groups.entries()]
    .map(([key, rs]) => ({
      key,
      n: rs.length,
      clarity: mean(rs.flatMap((r) => (r.clarity === undefined ? [] : [r.clarity]))),
      cute: mean(rs.flatMap((r) => (r.cute === undefined ? [] : [r.cute]))),
    }))
    .sort((a, b) => (b.clarity ?? 0) - (a.clarity ?? 0));
}
