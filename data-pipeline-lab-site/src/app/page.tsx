"use client";

import { useEffect, useState } from "react";

type Row = {
  keyword: string;
  theme: string;
  count7d: number;
  countPrev7d: number;
  share7d: number;
  sharePrev7d: number;
  score: number;
};

type Point = { date: string; value: number };
type Series = { key: string; label: string; points: Point[] };

type SignalResponse = {
  mode: string;
  updatedAt: string;
  sourceThrough?: string | null;
  coverageStart?: string | null;
  sampleSize?: number;
  note?: string;
  windows?: {
    current: string;
    previous: string;
    papers7d: number;
    papersPrev7d: number;
  };
  items: Row[];
  history?: {
    days: string[];
    keywords: Series[];
    themes: Series[];
  };
};

const count = (value?: number) =>
  typeof value === "number" && Number.isFinite(value) ? value.toLocaleString("en-US") : "—";

function dateLabel(value?: string | null, year = true) {
  if (!value || !Number.isFinite(Date.parse(value))) return "Unknown";
  return new Date(value).toLocaleDateString("en-US", {
    timeZone: "UTC", month: "short", day: "numeric", year: year ? "numeric" : undefined,
  });
}

function Trends({ history, coverageStart, sourceThrough }:
  Pick<SignalResponse, "history" | "coverageStart" | "sourceThrough">) {
  const [group, setGroup] = useState<"keywords" | "themes">("keywords");
  const [cursor, setCursor] = useState<number>();
  // If history is absent the API can synthesize a zero series ending today.
  // Never project those zeros onto days outside the source coverage.
  const start = coverageStart?.slice(0, 10);
  const end = sourceThrough?.slice(0, 10);
  const dates = history?.days ?? [];
  const days = end && dates.at(-1) === end
    ? dates.filter(day => !start || day >= start)
    : [];
  const index = cursor ?? days.length - 1;
  const series = history?.[group] ?? [];

  // Join by source date, not position. An omitted reading is not a zero.
  const rows = series.map(({ key, label, points }) => {
    const byDay = new Map(points.map(p => [p.date, p.value]));
    return { key, label, values: days.map(day => byDay.get(day)) };
  });
  const max = Math.max(0, ...rows.flatMap(row =>
    row.values.filter((value): value is number => Number.isFinite(value))
  ));

  return (
    <section className="scope" aria-labelledby="daily">
      <div className="toolbar">
        <h2 id="daily">Daily mentions</h2>
        <div className="switch" role="group" aria-label="Group daily mentions by">
          {(["keywords", "themes"] as const).map(key =>
            <button key={key} aria-pressed={group === key} onClick={() => setGroup(key)}>
              {key === "keywords" ? "Keywords" : "Themes"}
            </button>
          )}
        </div>
      </div>
      {!days.length || !rows.length ? (
        <p role="status">Daily {group} data unavailable for this source window.</p>
      ) : (
        <>
          <div className="chart-head">
            <span>{days.length} source {days.length === 1 ? "day" : "days"}</span>
            <span>Shared scale: {max ? `0–${count(max)} papers` : "no positive counts"}</span>
            <strong>{dateLabel(days[index], false)}</strong>
          </div>
          <div className="traces">
            {rows.map(row => (
              <div className="trace" key={row.key}>
                <span>{row.label}</span>
                <div className="bars" aria-hidden="true">
                  {row.values.map((value, i) =>
                    <i key={days[i]} className={i === index ? "selected" : ""}
                      data-reading={!Number.isFinite(value) ? "missing" : value === 0 ? "zero" : "value"}
                      style={{ height: value && max ? `${value / max * 100}%` : undefined }}
                    />
                  )}
                </div>
                <strong>{count(row.values[index])}</strong>
              </div>
            ))}
            <input type="range" min="0" max={days.length - 1} value={index}
              onChange={event => setCursor(event.currentTarget.valueAsNumber)}
              aria-label="Inspect source date" aria-valuetext={dateLabel(days[index])}
              aria-describedby="selected-values" />
          </div>
          <p className="reader" id="selected-values" aria-live="polite">
            {rows.map(row => `${row.label}: ${Number.isFinite(row.values[index]) ? count(row.values[index]) : "missing"}`).join(", ")}
          </p>
          <div className="axis">
            <span>{dateLabel(days[0], false)}</span>
            <span>Drag or use arrow keys</span>
            <span>{dateLabel(days.at(-1), false)}</span>
          </div>
          <p className="key">Each bar counts matching papers. A dot means zero. Stripes mean no reading.</p>
        </>
      )}
    </section>
  );
}

function Explorer({ items, windows }: Pick<SignalResponse, "items" | "windows">) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase().replaceAll("_", " ");
  const matches = items.filter(row =>
    `${row.keyword} ${row.theme.replaceAll("_", " ")}`.toLowerCase().includes(term)
  );
  return (
    <section id="comparison" aria-labelledby="weekly">
      <div className="toolbar">
        <h2 id="weekly">Seven-day comparison</h2>
        <input type="search" placeholder="Find a keyword or theme" aria-label="Find a keyword or theme"
          value={query} onChange={event => setQuery(event.target.value)} />
      </div>
      <p>Sampled papers: {count(windows?.papers7d)} in the final week, {count(windows?.papersPrev7d)} in the previous week. A dash means unavailable.</p>
      {matches.length ? (
        <table>
          <thead>
            <tr><th>Keyword / theme</th><th>Final 7d</th><th>Prior 7d</th><th>Final share</th><th>Score</th></tr>
          </thead>
          <tbody>
            {matches.map(row => (
              <tr key={row.keyword}>
                <th scope="row">{row.keyword}<small>{row.theme.replaceAll("_", " ")}</small></th>
                <td>{count(row.count7d)}</td>
                <td>{count(row.countPrev7d)}</td>
                <td>{windows?.papers7d !== 0 && Number.isFinite(row.share7d) ? (row.share7d * 100).toFixed(1) + "%" : "—"}</td>
                <td>{Number.isFinite(row.score) ? row.score.toFixed(3) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : items.length ? (
        <p role="status">No matches. <button onClick={() => setQuery("")}>Clear filter</button></p>
      ) : <p role="status">No keyword comparisons in this snapshot.</p>}
      <details id="method">
        <summary>How to read the scores</summary>
        <p>Share is the fraction of sampled papers matching a keyword. Scores combine 60% count growth and 40% change in share. Growth uses the prior count or 1, whichever is larger, as its denominator.</p>
        <p>The index includes up to 25 terms with at least three matches in either week. A paper can match multiple terms. These counts describe the sample, not all of arXiv.</p>
      </details>
    </section>
  );
}

export default function Home() {
  const [snapshot, setSnapshot] = useState<SignalResponse>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/signals", { cache: "no-store", signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error("Snapshot unavailable");
        const data = await response.json();
        if (!Array.isArray(data?.items)) throw new Error("Invalid snapshot");
        setSnapshot(data);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, []);

  // A missing cache can return HTTP 200 with a request timestamp and empty arrays.
  const empty = snapshot && !snapshot.sourceThrough && !snapshot.items.length &&
    !snapshot.history?.days?.length && !snapshot.sampleSize;
  return (
    <main>
      <header>
        <h1>
          <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" stroke="currentColor" strokeWidth="3">
            <path d="M3 15v6 M9 9v18 M15 2v32 M21 11v14 M27 6v24 M33 14v8" />
          </svg>
          Research Signal Lab
        </h1>
        <span>Research archive</span>
      </header>
      {failed ? (
        <p role="alert">Snapshot unavailable. <button onClick={() => location.reload()}>Retry</button></p>
      ) : !snapshot ? (
        <p role="status">Loading the saved snapshot…</p>
      ) : empty ? (
        <p role="status">No snapshot data available. No source dates or counts were reported.</p>
      ) : (
        <>
          <div className="mast">
            <div>
              <span className="stamp">arXiv snapshot · Not live</span>
              <h2>{count(snapshot.sampleSize)} sampled papers</h2>
            </div>
            <dl>
              <div><dt>Source through</dt><dd>{dateLabel(snapshot.sourceThrough)}</dd></div>
              <div><dt>Built on</dt><dd>{dateLabel(snapshot.updatedAt)}</dd></div>
            </dl>
          </div>
          <Trends history={snapshot.history} coverageStart={snapshot.coverageStart} sourceThrough={snapshot.sourceThrough} />
          <Explorer items={snapshot.items} windows={snapshot.windows} />
          <footer>{snapshot.note} Dates shown in UTC.</footer>
        </>
      )}
    </main>
  );
}
