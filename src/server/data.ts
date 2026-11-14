import { createServerFn } from '@tanstack/react-start';
import sample from '@/data/sample.csv?raw';
import { board } from '@/content';

export interface Row {
  date: string;
  category: string;
  amount: number;
}

export interface Dataset {
  rows: Row[];
  unreadable: number;
  source: 'sheet' | 'sample';
  readAt: string;
}

/** A CSV line split on commas, with quoted fields ("a, b") and doubled quotes kept. */
export function splitCsv(line: string): string[] {
  const out: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]!;
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      out.push(field);
      field = '';
    } else field += ch;
  }
  out.push(field);
  return out.map((f) => f.trim());
}

export function parseCsv(text: string): { rows: Row[]; unreadable: number } {
  const lines = text.replace(/\r/g, '').split('\n').filter((l) => l.trim());
  const head = splitCsv(lines[0] ?? '').map((h) => h.toLowerCase());
  const at = {
    date: head.indexOf(board.columns.date),
    category: head.indexOf(board.columns.category),
    amount: head.indexOf(board.columns.amount),
  };
  const rows: Row[] = [];
  let unreadable = 0;
  for (const line of lines.slice(1)) {
    const f = splitCsv(line);
    const date = f[at.date] ?? '';
    const amount = Number((f[at.amount] ?? '').replace(/\s/g, '').replace(',', '.'));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(amount)) {
      unreadable++;
      continue;
    }
    rows.push({ date, category: f[at.category] || '—', amount });
  }
  return { rows: rows.sort((a, b) => a.date.localeCompare(b.date)), unreadable };
}

let cache: { at: number; data: Dataset } | null = null;

/** The sheet published as CSV (DATA_CSV_URL), read at most every five minutes; the sample otherwise. */
export const loadData = createServerFn({ method: 'GET' }).handler(async (): Promise<Dataset> => {
  if (cache && Date.now() - cache.at < 5 * 60_000) return cache.data;
  const url = process.env.DATA_CSV_URL;
  let text = sample;
  let source: Dataset['source'] = 'sample';
  if (url) {
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) }).catch(() => null);
    if (res?.ok) {
      text = await res.text();
      source = 'sheet';
    }
  }
  const data = { ...parseCsv(text), source, readAt: new Date().toISOString() };
  cache = { at: Date.now(), data };
  return data;
});
