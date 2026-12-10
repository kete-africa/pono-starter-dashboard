import { createServerFn } from '@tanstack/react-start';
import sample from './sample.csv?raw';
import { parseCsv, type Dataset } from './domain';

export type { Dataset, Row } from './domain';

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
