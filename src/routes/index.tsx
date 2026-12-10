import { createFileRoute } from '@tanstack/react-router';
import { board, money } from '@/content';
import { loadData, type Row } from '@/features/board/server';

export const Route = createFileRoute('/')({
  loader: () => loadData(),
  component: Dashboard,
});

const month = (date: string) => date.slice(0, 7);

function sumBy(rows: Row[], key: (r: Row) => string): [string, number][] {
  const totals = new Map<string, number>();
  for (const r of rows) totals.set(key(r), (totals.get(key(r)) ?? 0) + r.amount);
  return [...totals.entries()];
}

function Dashboard() {
  const data = Route.useLoaderData();
  const { rows } = data;
  const total = rows.reduce((s, r) => s + r.amount, 0);
  const months = sumBy(rows, (r) => month(r.date)).sort(([a], [b]) => a.localeCompare(b));
  const last = months.at(-1)?.[1] ?? 0;
  const before = months.at(-2)?.[1] ?? 0;
  const trend = before ? Math.round(((last - before) / before) * 100) : null;
  const categories = sumBy(rows, (r) => r.category).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...months.map(([, v]) => v));

  return (
    <>
      <section className="hero" style={{ paddingBottom: 24 }}>
        <h1>{board.name}</h1>
        <p>{board.description}</p>
        <p className="muted" style={{ fontSize: 14 }}>
          {board.source} : {data.source === 'sheet' ? 'DATA_CSV_URL' : board.sample} · {board.readAt}{' '}
          {new Date(data.readAt).toLocaleTimeString('fr-FR')}
          {data.unreadable > 0 ? ` · ${data.unreadable} ${board.unreadable}` : ''}
        </p>
      </section>
      {rows.length === 0 ? (
        <p className="notice">{board.noData}</p>
      ) : (
        <>
          <div className="grid">
            <Kpi label={board.kpis.total} value={money(total)} />
            <Kpi label={board.kpis.count} value={String(rows.length)} />
            <Kpi label={board.kpis.average} value={money(Math.round(total / rows.length))} />
            <Kpi
              label={board.kpis.trend}
              value={trend === null ? money(last) : `${trend > 0 ? '+' : ''}${trend} %`}
            />
          </div>
          <section>
            <h2>{board.byMonth}</h2>
            <div className="card">
              <svg viewBox={`0 0 ${months.length * 60} 180`} role="img" aria-label={board.byMonth} style={{ width: '100%', height: 220 }}>
                {months.map(([m, v], i) => {
                  const h = Math.round((v / max) * 140);
                  return (
                    <g key={m}>
                      <rect x={i * 60 + 12} y={150 - h} width={36} height={h} rx={6} fill="var(--accent)">
                        <title>{`${m} : ${money(v)}`}</title>
                      </rect>
                      <text x={i * 60 + 30} y={170} textAnchor="middle" fontSize="11" fill="currentColor">
                        {m.slice(5)}/{m.slice(2, 4)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>
          <section>
            <h2>{board.byCategory}</h2>
            <div className="card">
              {categories.map(([c, v]) => (
                <div key={c} style={{ marginBottom: 12 }}>
                  <div className="row" style={{ justifyContent: 'space-between' }}>
                    <span>{c}</span>
                    <strong>{money(v)}</strong>
                  </div>
                  <div style={{ height: 8, background: 'var(--line)', borderRadius: 4 }}>
                    <div style={{ width: `${Math.round((v / total) * 100)}%`, height: 8, background: 'var(--accent)', borderRadius: 4 }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2>{board.latest}</h2>
            <table>
              <thead>
                <tr>
                  <th>{board.headers.date}</th>
                  <th>{board.headers.category}</th>
                  <th>{board.headers.amount}</th>
                </tr>
              </thead>
              <tbody>
                {rows
                  .slice(-10)
                  .reverse()
                  .map((r, i) => (
                    <tr key={`${r.date}-${i}`}>
                      <td>{r.date}</td>
                      <td>{r.category}</td>
                      <td>{money(r.amount)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </>
  );
}

function Kpi({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="card">
      <p>{label}</p>
      <h3 style={{ fontSize: 26, margin: '6px 0 0' }}>{value}</h3>
    </div>
  );
}
