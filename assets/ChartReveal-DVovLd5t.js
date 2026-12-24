var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './ChartReveal.css';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span
            key={'d' + (chars.length - i)}
            data-drum-col=""
            aria-hidden="true"
            style={{ '--d': on ? Number(c) : 0, '--i': i }}
          >
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

/**
 * ChartReveal — an SVG line, area or bar chart that draws itself in when it
 * scrolls into view. A scrub cursor shows the values at a point with the mouse,
 * touch, pen or the keyboard, and a hidden data table carries every value for
 * screen readers.
 */

/** Sample data: replace it with your own. */
const SAMPLE_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SAMPLE_SERIES = [
  { name: 'This year', values: [3200, 3750, 4100, 3980, 5150, 5900, 6420, 6100, 7280, 7900, 8650, 9400] },
  { name: 'Last year', values: [2900, 3100, 2980, 3620, 3900, 4380, 4200, 4870, 5120, 5600, 5890, 6300] },
];

const NO_LABELS = [];
const COMPACT = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const defaultFormat = (v) => COMPACT.format(v);

const PAD_T = 14;
const PAD_B = 10;
const PAD_X = 14;
const DASHES = ['', '7 5', '1.5 5'];
const r2 = (v) => Math.round(v * 100) / 100;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** Round axis bounds and 4–6 ticks that include zero. */
function scale(values) {
  let lo = Math.min(0, ...values);
  let hi = Math.max(0, ...values);
  if (lo === hi) hi = lo + 1;
  const raw = (hi - lo) / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  lo = Math.floor(lo / step) * step;
  hi = Math.ceil(hi / step) * step;
  const ticks = [];
  for (let k = 0; lo + k * step <= hi + step / 2; k++) ticks.push(Number((lo + k * step).toFixed(10)));
  return { lo, hi, ticks };
}

/** A smooth curve through the points that never overshoots them (monotone in x). */
function curve(pts) {
  const n = pts.length;
  if (n < 3) return pts.map((p, i) => (i ? 'L' : 'M') + r2(p[0]) + ' ' + r2(p[1])).join(' ');
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const at = (a, i) => a[i] ?? 0;
  const s = [];
  for (let i = 0; i < n - 1; i++) s.push((at(ys, i + 1) - at(ys, i)) / (at(xs, i + 1) - at(xs, i) || 1));
  const t = [at(s, 0)];
  for (let i = 1; i < n - 1; i++) {
    const a = at(s, i - 1);
    const b = at(s, i);
    t.push(a * b <= 0 ? 0 : 2 / (1 / a + 1 / b));
  }
  t.push(at(s, n - 2));
  let d = 'M' + r2(at(xs, 0)) + ' ' + r2(at(ys, 0));
  for (let i = 0; i < n - 1; i++) {
    const h = (at(xs, i + 1) - at(xs, i)) / 3;
    d +=
      ' C' +
      r2(at(xs, i) + h) +
      ' ' +
      r2(at(ys, i) + at(t, i) * h) +
      ' ' +
      r2(at(xs, i + 1) - h) +
      ' ' +
      r2(at(ys, i + 1) - at(t, i + 1) * h) +
      ' ' +
      r2(at(xs, i + 1)) +
      ' ' +
      r2(at(ys, i + 1));
  }
  return d;
}

/** Marker shape per series, so the series differ by more than colour. */
function Marker({ shape, x, y, size, className }) {
  if (shape === 1)
    return <rect className={className} x={r2(x - size)} y={r2(y - size)} width={size * 2} height={size * 2} rx={1} />;
  if (shape === 2) {
    const k = size * 1.35;
    return (
      <path
        className={className}
        d={
          'M' +
          r2(x) +
          ' ' +
          r2(y - k) +
          'L' +
          r2(x + k) +
          ' ' +
          r2(y) +
          'L' +
          r2(x) +
          ' ' +
          r2(y + k) +
          'L' +
          r2(x - k) +
          ' ' +
          r2(y) +
          'Z'
        }
      />
    );
  }
  return <circle className={className} cx={r2(x)} cy={r2(y)} r={size} />;
}

/** @param {Record<string, any>} props */
export default function ChartReveal({
  radius = 16,
  showLegend = true,
  showGrid = true,
  seriesCount = 3,
  labels,
  series,
  type = 'area',
  title = 'Monthly readers',
  note,
  format = defaultFormat,
  height = 240,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}) {
  const uid = useId();
  const sid = 'chrev' + uid.replace(/[^\\w-]/g, '');
  const sample = series === undefined;
  const allSeries = useMemo(
    () => (series ?? SAMPLE_SERIES).slice(0, Math.max(1, Math.min(3, seriesCount))),
    [series, seriesCount],
  );
  const names = labels ?? (sample ? SAMPLE_LABELS : NO_LABELS);
  const n = allSeries.length ? Math.max(names.length, ...allSeries.map((s) => s.values.length)) : 0;
  const noteText = note ?? (sample ? 'Sample data' : '');
  const H = Math.max(120, height);

  const [W, setW] = useState(640);
  const [measured, setMeasured] = useState(false);
  const [picked, setPicked] = useState(-1);
  const [scrub, setScrub] = useState(false);
  const [live, setLive] = useState('');
  const rootRef = useRef(null);
  const plotRef = useRef(null);
  const capture = useRef(-1);
  const timer = useRef(0);
  const active = n ? (picked < 0 ? n - 1 : clamp(picked, 0, n - 1)) : -1;

  const data = useMemo(() => {
    const label = (i) => names[i] ?? 'Point ' + (i + 1);
    const rows = allSeries.map((s) =>
      Array.from({ length: n }, (_, i) => {
        const v = s.values[i];
        return typeof v === 'number' && Number.isFinite(v) ? v : 0;
      }),
    );
    const { lo, hi, ticks } = scale(rows.flat());
    const top = PAD_T;
    const bottom = H - PAD_B;
    const y = (v) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);
    const band = n ? W / n : W;
    const x = (i) => (type === 'bar' ? band * (i + 0.5) : n <= 1 ? W / 2 : PAD_X + (i * (W - PAD_X * 2)) / (n - 1));
    const base = y(clamp(0, lo, hi));
    const lines = rows.map((row) => curve(row.map((v, i) => [x(i), y(v)])));
    const area =
      type === 'area' && n > 1 && rows[0]
        ? (lines[0] ?? '') + ' L' + r2(x(n - 1)) + ' ' + r2(base) + ' L' + r2(x(0)) + ' ' + r2(base) + ' Z'
        : '';
    return { label, rows, ticks, y, x, band, base, lines, area };
  }, [allSeries, names, n, H, W, type]);

  const readout = (i) => data.rows.map((row, k) => (allSeries[k]?.name ?? '') + ' ' + format(row[i] ?? 0)).join(', ');
  const announce = (i) => data.label(i) + '. ' + readout(i) + '. Point ' + (i + 1) + ' of ' + n + '.';

  // Measure the plot so the SVG is drawn 1:1 (text and strokes never stretch).
  useEffect(() => {
    const el = plotRef.current;
    if (!el) return;
    const read = () => {
      const w = Math.round(el.clientWidth);
      if (w > 0) setW(w);
      setMeasured(true);
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [n]);

  // Draw-in: the server renders the finished chart. Only after this effect
  // arms it does it hide, and it draws in once it scrolls into view.
  const hasData = n > 0;
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !hasData || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.setAttribute('data-anim', 'armed');
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        void root.getBoundingClientRect();
        root.setAttribute('data-anim', 'play');
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      root.removeAttribute('data-anim');
    };
  }, [hasData]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = (i) => {
    const next = clamp(i, 0, n - 1);
    setPicked(next);
    setScrub(true);
    // Throttled: only the point the user settles on is read out.
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLive(announce(next)), 320);
  };

  const indexAt = (clientX) => {
    const el = plotRef.current;
    if (!el) return active;
    const rect = el.getBoundingClientRect();
    const px = ((clientX - rect.left) / (rect.width || 1)) * W;
    if (type === 'bar') return Math.floor(px / data.band);
    return n <= 1 ? 0 : Math.round(((px - PAD_X) / (W - PAD_X * 2)) * (n - 1));
  };

  const onPointerDown = (e) => {
    if (!n || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.pointerType !== 'mouse') {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
        capture.current = e.pointerId;
      } catch {
        capture.current = -1;
      }
    }
    go(indexAt(e.clientX));
  };
  const onPointerMove = (e) => {
    if (!n) return;
    if (e.pointerType === 'mouse' || capture.current === e.pointerId) {
      const i = clamp(indexAt(e.clientX), 0, n - 1);
      if (i !== active || !scrub) go(i);
    }
  };
  const onPointerEnd = (e) => {
    if (capture.current !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    capture.current = -1;
  };
  const onPointerLeave = (e) => {
    if (e.pointerType === 'mouse' && document.activeElement !== e.currentTarget) setScrub(false);
  };

  const onKeyDown = (e) => {
    if (!n) return;
    const page = Math.max(1, Math.round(n / 10));
    const moves = {
      ArrowRight: active + 1,
      ArrowUp: active + 1,
      ArrowLeft: active - 1,
      ArrowDown: active - 1,
      Home: 0,
      End: n - 1,
      PageUp: active + page,
      PageDown: active - page,
    };
    const next = moves[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(next);
  };

  const vars = { '--chrev-radius': Math.max(0, radius) + 'px', '--chrev-accent-prop': accent, '--chrev-h': H + 'px' };
  const showMarkers = type !== 'bar' && n <= 24;
  const tickLabels = data.ticks.map((t) => format(t));
  const widest = tickLabels.reduce((a, b) => (b.length > a.length ? b : a), '');
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(W / 52))));
  const ax = active >= 0 ? data.x(active) : 0;
  const tipRight = ax > W / 2;
  const summary =
    title +
    '. ' +
    (type === 'bar' ? 'Bar' : type === 'line' ? 'Line' : 'Area') +
    ' chart of ' +
    allSeries.map((s) => s.name).join(', ') +
    (n ? ' over ' + n + ' points, from ' + data.label(0) + ' to ' + data.label(n - 1) + '.' : '.') +
    (noteText ? ' ' + noteText + '.' : '') +
    ' All values are in the table that follows.';
  const groupW = data.band * 0.72;
  const slot = allSeries.length ? groupW / allSeries.length : groupW;

  return (
    <figure
      data-m="pane"
      id={id}
      data-mech="chart-reveal"
      ref={rootRef}
      className={'cg-chrev ' + className}
      data-theme={theme}
      data-decoration={decoration}
      data-type={type}
      style={vars}
    >
      <figcaption className="cg-chrev__cap">
        <span className="cg-chrev__title">{title}</span>
        {noteText && (
          <span data-m="tag" className="cg-chrev__note">
            {noteText}
          </span>
        )}
      </figcaption>
      {active >= 0 && (
        <div className="cg-chrev__big" aria-hidden="true">
          <span className="cg-chrev__big-value">
            <MechDrum text={String(format(data.rows[0]?.[active] ?? 0))} />
          </span>
          <span className="cg-chrev__big-label">{data.label(active) + ' · ' + (allSeries[0]?.name ?? '')}</span>
        </div>
      )}
      {showLegend && n > 0 && (
        <ul className="cg-chrev__legend" aria-label="Legend">
          {allSeries.map((s, k) => (
            <li key={k} className="cg-chrev__key" style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' }}>
              <svg
                className="cg-chrev__swatch"
                viewBox="0 0 28 12"
                width="28"
                height="12"
                aria-hidden="true"
                focusable="false"
              >
                {type === 'bar' ? (
                  <rect
                    className="cg-chrev__key-bar"
                    data-k={k}
                    x="5"
                    y="1"
                    width="18"
                    height="10"
                    rx="2"
                    style={k === 1 ? { fill: 'url(#' + sid + '-hatch)' } : undefined}
                  />
                ) : (
                  <>
                    <line
                      className="cg-chrev__line"
                      x1="1"
                      y1="6"
                      x2="27"
                      y2="6"
                      strokeDasharray={DASHES[k] || undefined}
                    />
                    <Marker shape={k} x={14} y={6} size={3.2} className="cg-chrev__marker" />
                  </>
                )}
              </svg>
              <span className="cg-chrev__key-name">{s.name}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="cg-chrev__frame">
        <div className="cg-chrev__yaxis" aria-hidden="true">
          <span className="cg-chrev__sizer">{widest}</span>
          {n > 0 &&
            data.ticks.map((t, i) => (
              <span key={i} className="cg-chrev__ytick" style={{ top: r2(data.y(t)) + 'px' }}>
                {tickLabels[i]}
              </span>
            ))}
        </div>
        {n === 0 ? (
          <p className="cg-chrev__empty">No data to show.</p>
        ) : (
          <div
            ref={plotRef}
            className="cg-chrev__plot"
            role="slider"
            tabIndex={0}
            aria-label={title + ', move through points'}
            aria-orientation="horizontal"
            aria-valuemin={1}
            aria-valuemax={n}
            aria-valuenow={active + 1}
            aria-valuetext={data.label(active) + ': ' + readout(active)}
            aria-describedby={sid + '-sum ' + sid + '-hint'}
            data-scrub={scrub || undefined}
            onKeyDown={onKeyDown}
            onFocus={() => setScrub(true)}
            onBlur={() => setScrub(false)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onPointerLeave={onPointerLeave}
          >
            <svg
              className="cg-chrev__svg"
              viewBox={'0 0 ' + W + ' ' + H}
              width="100%"
              height={H}
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <pattern
                  id={sid + '-hatch'}
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <rect className="cg-chrev__hatch-bg" width="6" height="6" />
                  <line className="cg-chrev__hatch" x1="0" y1="0" x2="0" y2="6" />
                </pattern>
                <clipPath id={sid + '-wipe'}>
                  <rect className="cg-chrev__wipe" x="0" y="0" width={W} height={H} />
                </clipPath>
              </defs>
              {showGrid &&
                data.ticks.map((t, i) => (
                  <line
                    key={i}
                    className="cg-chrev__grid"
                    data-zero={t === 0 || undefined}
                    x1="0"
                    x2={W}
                    y1={r2(data.y(t))}
                    y2={r2(data.y(t))}
                    vectorEffect={measured ? undefined : 'non-scaling-stroke'}
                  />
                ))}
              {type === 'bar' && scrub && (
                <rect
                  className="cg-chrev__band"
                  x={r2(data.band * active)}
                  y={PAD_T - 6}
                  width={r2(data.band)}
                  height={H - PAD_T - PAD_B + 6}
                />
              )}
              {type === 'bar' ? (
                <g>
                  {data.rows.map((row, k) =>
                    row.map((v, i) => {
                      const y0 = data.y(Math.max(v, 0));
                      const h = Math.max(Math.abs(data.y(v) - data.base), v === 0 ? 0 : 1);
                      return (
                        <rect
                          key={k + '-' + i}
                          className="cg-chrev__bar"
                          data-k={k}
                          data-neg={v < 0 || undefined}
                          x={r2(data.x(i) - groupW / 2 + k * slot + 1)}
                          y={r2(v < 0 ? data.base : y0)}
                          width={r2(Math.max(1, slot - 2))}
                          height={r2(h)}
                          rx={Math.min(3, slot / 4)}
                          style={{
                            '--c': 'var(--chrev-s' + (k + 1) + ')',
                            '--d': Math.round(i * Math.min(45, 700 / n)) + 'ms',
                            fill: k === 1 ? 'url(#' + sid + '-hatch)' : undefined,
                          }}
                        />
                      );
                    }),
                  )}
                </g>
              ) : (
                <g clipPath={'url(#' + sid + '-wipe)'}>
                  {data.area && (
                    <path className="cg-chrev__area" d={data.area} fill="var(--chrev-s1)" fillOpacity={0.15} />
                  )}
                  {data.lines.map((d, k) => (
                    <g key={k} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' }}>
                      {n > 1 && (
                        <path
                          className="cg-chrev__line"
                          d={d}
                          strokeDasharray={DASHES[k] || undefined}
                          vectorEffect={measured ? undefined : 'non-scaling-stroke'}
                        />
                      )}
                      {(showMarkers || n === 1) &&
                        (data.rows[k] ?? []).map((v, i) => (
                          <Marker
                            key={i}
                            shape={k}
                            x={data.x(i)}
                            y={data.y(v)}
                            size={3.4}
                            className="cg-chrev__marker"
                          />
                        ))}
                    </g>
                  ))}
                </g>
              )}
              {type !== 'bar' && scrub && (
                <g className="cg-chrev__cursor">
                  <line className="cg-chrev__cursor-line" x1={r2(ax)} x2={r2(ax)} y1={PAD_T - 6} y2={H - PAD_B} />
                  {data.rows.map((row, k) => (
                    <g key={k} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' }}>
                      <Marker shape={k} x={ax} y={data.y(row[active] ?? 0)} size={5.2} className="cg-chrev__dot" />
                    </g>
                  ))}
                </g>
              )}
            </svg>
            {scrub && (
              <div
                data-m="drop"
                className="cg-chrev__tip"
                aria-hidden="true"
                style={
                  tipRight
                    ? { right: r2(((W - ax) / W) * 100) + '%', marginRight: 12 }
                    : { left: r2((ax / W) * 100) + '%', marginLeft: 12 }
                }
              >
                <span className="cg-chrev__tip-label">{data.label(active)}</span>
                {data.rows.map((row, k) => (
                  <span key={k} className="cg-chrev__tip-row" style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' }}>
                    <span className="cg-chrev__tip-key" data-k={k} />
                    <span className="cg-chrev__tip-name">{allSeries[k]?.name}</span>
                    <span className="cg-chrev__tip-value">{format(row[active] ?? 0)}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
        <span aria-hidden="true" />
        {n > 0 && (
          <div className="cg-chrev__xaxis" aria-hidden="true">
            {Array.from({ length: n }, (_, i) =>
              (n - 1 - i) % every === 0 ? (
                <span
                  key={i}
                  className="cg-chrev__xtick"
                  data-edge={i === 0 && type !== 'bar' ? 'start' : i === n - 1 && type !== 'bar' ? 'end' : undefined}
                  data-on={(scrub && i === active) || undefined}
                  style={{
                    left: r2((data.x(i) / W) * 100) + '%',
                    maxWidth: Math.round(Math.max(36, (W / n) * every - 6)) + 'px',
                  }}
                >
                  {data.label(i)}
                </span>
              ) : null,
            )}
          </div>
        )}
      </div>
      <p id={sid + '-sum'} className="cg-chrev__sr">
        {summary}
      </p>
      <p id={sid + '-hint'} className="cg-chrev__sr">
        Use the arrow keys to move between points, Page Up and Page Down to move by a tenth, Home and End to jump to the
        first or last point.
      </p>
      {n > 0 && (
        <table className="cg-chrev__sr">
          <caption>{title + (noteText ? ' (' + noteText + ')' : '')}</caption>
          <thead>
            <tr>
              <th scope="col">Point</th>
              {allSeries.map((s, k) => (
                <th key={k} scope="col">
                  {s.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: n }, (_, i) => (
              <tr key={i}>
                <th scope="row">{data.label(i)}</th>
                {data.rows.map((row, k) => (
                  <td key={k}>{format(row[i] ?? 0)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="cg-chrev__sr" role="status" aria-live="polite" aria-atomic="true">
        {live}
      </div>
    </figure>
  );
}
`;export{e as default};