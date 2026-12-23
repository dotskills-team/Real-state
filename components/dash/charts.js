"use client";

import { useState } from "react";

const smooth = (pts) => {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const cx = (x0 + x1) / 2;
    d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
  }
  return d;
};

export function AreaChart({ data, labels, color = "#e4002b", unit = "", height = 240, extra }) {
  const W = 700, H = height, p = { l: 38, r: 12, t: 16, b: 28 };
  const all = extra ? [...data, ...extra.data] : data;
  const max = Math.ceil(Math.max(...all) * 1.15);
  const x = (i) => p.l + (i * (W - p.l - p.r)) / (data.length - 1);
  const y = (v) => p.t + (1 - v / max) * (H - p.t - p.b);
  const pts = data.map((v, i) => [x(i), y(v)]);
  const line = smooth(pts);
  const area = `${line} L${x(data.length - 1)},${H - p.b} L${x(0)},${H - p.b} Z`;
  const [hv, setHv] = useState(null);
  const id = "g" + color.replace("#", "");
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t * 10) / 10);
  return (
    <div className="dc-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} className="dc-svg" onMouseLeave={() => setHv(null)}>
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity=".28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={p.l} x2={W - p.r} y1={y(t)} y2={y(t)} stroke="#ebe8df" />
            <text x={p.l - 8} y={y(t) + 4} textAnchor="end" className="dc-tick">{t}{unit}</text>
          </g>
        ))}
        {labels.map((l, i) => (
          <text key={l} x={x(i)} y={H - 8} textAnchor="middle" className="dc-tick">{l}</text>
        ))}
        <path d={area} fill={`url(#${id})`} />
        {extra && <path d={smooth(extra.data.map((v, i) => [x(i), y(v)]))} fill="none" stroke={extra.color} strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" />}
        <path d={line} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" className="dc-line" />
        {data.map((v, i) => (
          <g key={i} onMouseEnter={() => setHv(i)}>
            <rect x={x(i) - 22} y={p.t} width="44" height={H - p.t - p.b} fill="transparent" />
            {hv === i && <line x1={x(i)} x2={x(i)} y1={p.t} y2={H - p.b} stroke={color} strokeOpacity=".3" strokeDasharray="3 3" />}
            <circle cx={x(i)} cy={y(v)} r={hv === i ? 6 : 0} fill="#fff" stroke={color} strokeWidth="3" />
          </g>
        ))}
        {hv !== null && (
          <g transform={`translate(${Math.min(Math.max(x(hv), 60), W - 70)},${Math.max(y(data[hv]) - 46, 4)})`}>
            <rect x="-50" width="100" height="34" rx="8" fill="#141617" />
            <text y="14" textAnchor="middle" className="dc-tt-s">{labels[hv]}</text>
            <text y="28" textAnchor="middle" className="dc-tt">{data[hv]}{unit}{extra ? ` · ${extra.data[hv]}${unit}` : ""}</text>
          </g>
        )}
      </svg>
    </div>
  );
}

export function BarChart({ series, labels, height = 240, unit = "" }) {
  const W = 700, H = height, p = { l: 38, r: 10, t: 14, b: 28 };
  const max = Math.ceil(Math.max(...series.flatMap((s) => s.data)) * 1.15);
  const n = labels.length, gw = (W - p.l - p.r) / n, bw = Math.min(26, (gw - 14) / series.length);
  const y = (v) => p.t + (1 - v / max) * (H - p.t - p.b);
  const [hv, setHv] = useState(null);
  return (
    <div className="dc-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} className="dc-svg" onMouseLeave={() => setHv(null)}>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const v = Math.round(max * t * 10) / 10;
          return (
            <g key={t}>
              <line x1={p.l} x2={W - p.r} y1={y(v)} y2={y(v)} stroke="#ebe8df" />
              <text x={p.l - 8} y={y(v) + 4} textAnchor="end" className="dc-tick">{v}{unit}</text>
            </g>
          );
        })}
        {labels.map((l, i) => {
          const cx = p.l + gw * i + gw / 2;
          return (
            <g key={l} onMouseEnter={() => setHv(i)}>
              <rect x={p.l + gw * i} y={p.t} width={gw} height={H - p.t - p.b} fill={hv === i ? "rgba(20,22,23,.04)" : "transparent"} />
              {series.map((s, k) => {
                const bx = cx - (series.length * bw + (series.length - 1) * 4) / 2 + k * (bw + 4);
                return <rect key={k} x={bx} y={y(s.data[i])} width={bw} height={H - p.b - y(s.data[i])} rx="5" fill={s.color} className="dc-bar" style={{ animationDelay: i * 40 + "ms" }} />;
              })}
              <text x={cx} y={H - 8} textAnchor="middle" className="dc-tick">{l}</text>
            </g>
          );
        })}
        {hv !== null && (
          <g transform={`translate(${Math.min(Math.max(p.l + gw * hv + gw / 2, 70), W - 80)},6)`}>
            <rect x="-62" width="124" height={16 + series.length * 14} rx="8" fill="#141617" />
            {series.map((s, k) => (
              <text key={k} y={18 + k * 14} textAnchor="middle" className="dc-tt-s">{s.name}: {s.data[hv]}{unit}</text>
            ))}
          </g>
        )}
      </svg>
      <div className="dc-legend">{series.map((s) => <span key={s.name}><i style={{ background: s.color }} />{s.name}</span>)}</div>
    </div>
  );
}

export function Donut({ items, center, sub }) {
  const total = items.reduce((a, b) => a + b.value, 0);
  const R = 62, C = 2 * Math.PI * R;
  let off = 0;
  const [hv, setHv] = useState(null);
  return (
    <div className="dd">
      <svg viewBox="0 0 160 160" className="dd-svg">
        <circle cx="80" cy="80" r={R} fill="none" stroke="#f0ede5" strokeWidth="18" />
        {items.map((it, i) => {
          const len = (it.value / total) * C;
          const el = (
            <circle key={it.label} cx="80" cy="80" r={R} fill="none" stroke={it.color} strokeWidth={hv === i ? 22 : 18}
              strokeDasharray={`${len - 3} ${C - len + 3}`} strokeDashoffset={-off} transform="rotate(-90 80 80)"
              strokeLinecap="butt" onMouseEnter={() => setHv(i)} onMouseLeave={() => setHv(null)} style={{ transition: "stroke-width .2s" }} />
          );
          off += len;
          return el;
        })}
        <text x="80" y="78" textAnchor="middle" className="dd-c">{hv !== null ? items[hv].value : center}</text>
        <text x="80" y="96" textAnchor="middle" className="dd-s">{hv !== null ? items[hv].label : sub}</text>
      </svg>
      <ul className="dd-leg">
        {items.map((it) => (
          <li key={it.label}><i style={{ background: it.color }} />{it.label}<b>{Math.round((it.value / total) * 100)}%</b></li>
        ))}
      </ul>
    </div>
  );
}

export function Spark({ data, color = "#e4002b" }) {
  const W = 90, H = 34, max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => [(i * W) / (data.length - 1), H - 4 - ((v - min) / (max - min || 1)) * (H - 8)]);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="90" height="34">
      <path d={smooth(pts)} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function HBars({ items, color = "#e4002b" }) {
  const max = Math.max(...items.map((i) => i.value));
  return (
    <ul className="hb">
      {items.map((i) => (
        <li key={i.label || i.name}>
          <span>{i.label || i.name}</span>
          <div><i style={{ width: (i.value / max) * 100 + "%", background: color }} /></div>
          <b>{i.value}</b>
        </li>
      ))}
    </ul>
  );
}

export function Funnel({ steps }) {
  const max = steps[0].value;
  return (
    <ul className="fn">
      {steps.map((s, i) => (
        <li key={s.label}>
          <div className="fn-bar" style={{ width: Math.max((s.value / max) * 100, 22) + "%", opacity: 1 - i * 0.14 }}>
            <span>{s.label}</span><b>{s.value}</b>
          </div>
          {i > 0 && <em>{Math.round((s.value / steps[i - 1].value) * 100)}%</em>}
        </li>
      ))}
    </ul>
  );
}
