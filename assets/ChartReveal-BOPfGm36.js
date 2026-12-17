var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';\r
import './ChartReveal.css';\r
\r
/**\r
 * ChartReveal — an SVG line, area or bar chart that draws itself in when it\r
 * scrolls into view. A scrub cursor shows the values at a point with the mouse,\r
 * touch, pen or the keyboard, and a hidden data table carries every value for\r
 * screen readers.\r
 */\r
\r
/** Sample data: replace it with your own. */\r
const SAMPLE_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];\r
const SAMPLE_SERIES = [\r
  { name: 'This year', values: [3200, 3750, 4100, 3980, 5150, 5900, 6420, 6100, 7280, 7900, 8650, 9400] },\r
  { name: 'Last year', values: [2900, 3100, 2980, 3620, 3900, 4380, 4200, 4870, 5120, 5600, 5890, 6300] },\r
];\r
\r
const NO_LABELS = [];\r
const COMPACT = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });\r
const defaultFormat = (v) => COMPACT.format(v);\r
\r
const PAD_T = 14;\r
const PAD_B = 10;\r
const PAD_X = 14;\r
const DASHES = ['', '7 5', '1.5 5'];\r
const r2 = (v) => Math.round(v * 100) / 100;\r
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));\r
\r
/** Round axis bounds and 4–6 ticks that include zero. */\r
function scale(values) {\r
  let lo = Math.min(0, ...values);\r
  let hi = Math.max(0, ...values);\r
  if (lo === hi) hi = lo + 1;\r
  const raw = (hi - lo) / 4;\r
  const mag = 10 ** Math.floor(Math.log10(raw));\r
  const norm = raw / mag;\r
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;\r
  lo = Math.floor(lo / step) * step;\r
  hi = Math.ceil(hi / step) * step;\r
  const ticks = [];\r
  for (let k = 0; lo + k * step <= hi + step / 2; k++) ticks.push(Number((lo + k * step).toFixed(10)));\r
  return { lo, hi, ticks };\r
}\r
\r
/** A smooth curve through the points that never overshoots them (monotone in x). */\r
function curve(pts) {\r
  const n = pts.length;\r
  if (n < 3) return pts.map((p, i) => (i ? 'L' : 'M') + r2(p[0]) + ' ' + r2(p[1])).join(' ');\r
  const xs = pts.map((p) => p[0]);\r
  const ys = pts.map((p) => p[1]);\r
  const at = (a, i) => a[i] ?? 0;\r
  const s = [];\r
  for (let i = 0; i < n - 1; i++) s.push((at(ys, i + 1) - at(ys, i)) / (at(xs, i + 1) - at(xs, i) || 1));\r
  const t = [at(s, 0)];\r
  for (let i = 1; i < n - 1; i++) {\r
    const a = at(s, i - 1);\r
    const b = at(s, i);\r
    t.push(a * b <= 0 ? 0 : 2 / (1 / a + 1 / b));\r
  }\r
  t.push(at(s, n - 2));\r
  let d = 'M' + r2(at(xs, 0)) + ' ' + r2(at(ys, 0));\r
  for (let i = 0; i < n - 1; i++) {\r
    const h = (at(xs, i + 1) - at(xs, i)) / 3;\r
    d +=\r
      ' C' +\r
      r2(at(xs, i) + h) +\r
      ' ' +\r
      r2(at(ys, i) + at(t, i) * h) +\r
      ' ' +\r
      r2(at(xs, i + 1) - h) +\r
      ' ' +\r
      r2(at(ys, i + 1) - at(t, i + 1) * h) +\r
      ' ' +\r
      r2(at(xs, i + 1)) +\r
      ' ' +\r
      r2(at(ys, i + 1));\r
  }\r
  return d;\r
}\r
\r
/** Marker shape per series, so the series differ by more than colour. */\r
function Marker({ shape, x, y, size, className }) {\r
  if (shape === 1)\r
    return <rect className={className} x={r2(x - size)} y={r2(y - size)} width={size * 2} height={size * 2} rx={1} />;\r
  if (shape === 2) {\r
    const k = size * 1.35;\r
    return (\r
      <path\r
        className={className}\r
        d={\r
          'M' +\r
          r2(x) +\r
          ' ' +\r
          r2(y - k) +\r
          'L' +\r
          r2(x + k) +\r
          ' ' +\r
          r2(y) +\r
          'L' +\r
          r2(x) +\r
          ' ' +\r
          r2(y + k) +\r
          'L' +\r
          r2(x - k) +\r
          ' ' +\r
          r2(y) +\r
          'Z'\r
        }\r
      />\r
    );\r
  }\r
  return <circle className={className} cx={r2(x)} cy={r2(y)} r={size} />;\r
}\r
\r
/** @param {Record<string, any>} props */\r
export default function ChartReveal({\r
  labels,\r
  series,\r
  type = 'area',\r
  title = 'Monthly readers',\r
  note,\r
  format = defaultFormat,\r
  height = 240,\r
  theme = 'dark',\r
  accent = '#4CB8FF',\r
  decoration = 'default',\r
  className = '',\r
}) {\r
  const uid = useId();\r
  const sid = 'chrev' + uid.replace(/[^\\w-]/g, '');\r
  const sample = series === undefined;\r
  const allSeries = useMemo(() => (series ?? SAMPLE_SERIES).slice(0, 3), [series]);\r
  const names = labels ?? (sample ? SAMPLE_LABELS : NO_LABELS);\r
  const n = allSeries.length ? Math.max(names.length, ...allSeries.map((s) => s.values.length)) : 0;\r
  const noteText = note ?? (sample ? 'Sample data' : '');\r
  const H = Math.max(120, height);\r
\r
  const [W, setW] = useState(640);\r
  const [measured, setMeasured] = useState(false);\r
  const [picked, setPicked] = useState(-1);\r
  const [scrub, setScrub] = useState(false);\r
  const [live, setLive] = useState('');\r
  const rootRef = useRef(null);\r
  const plotRef = useRef(null);\r
  const capture = useRef(-1);\r
  const timer = useRef(0);\r
  const active = n ? (picked < 0 ? n - 1 : clamp(picked, 0, n - 1)) : -1;\r
\r
  const data = useMemo(() => {\r
    const label = (i) => names[i] ?? 'Point ' + (i + 1);\r
    const rows = allSeries.map((s) =>\r
      Array.from({ length: n }, (_, i) => {\r
        const v = s.values[i];\r
        return typeof v === 'number' && Number.isFinite(v) ? v : 0;\r
      }),\r
    );\r
    const { lo, hi, ticks } = scale(rows.flat());\r
    const top = PAD_T;\r
    const bottom = H - PAD_B;\r
    const y = (v) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);\r
    const band = n ? W / n : W;\r
    const x = (i) => (type === 'bar' ? band * (i + 0.5) : n <= 1 ? W / 2 : PAD_X + (i * (W - PAD_X * 2)) / (n - 1));\r
    const base = y(clamp(0, lo, hi));\r
    const lines = rows.map((row) => curve(row.map((v, i) => [x(i), y(v)])));\r
    const area =\r
      type === 'area' && n > 1 && rows[0]\r
        ? (lines[0] ?? '') + ' L' + r2(x(n - 1)) + ' ' + r2(base) + ' L' + r2(x(0)) + ' ' + r2(base) + ' Z'\r
        : '';\r
    return { label, rows, ticks, y, x, band, base, lines, area };\r
  }, [allSeries, names, n, H, W, type]);\r
\r
  const readout = (i) => data.rows.map((row, k) => (allSeries[k]?.name ?? '') + ' ' + format(row[i] ?? 0)).join(', ');\r
  const announce = (i) => data.label(i) + '. ' + readout(i) + '. Point ' + (i + 1) + ' of ' + n + '.';\r
\r
  // Measure the plot so the SVG is drawn 1:1 (text and strokes never stretch).\r
  useEffect(() => {\r
    const el = plotRef.current;\r
    if (!el) return;\r
    const read = () => {\r
      const w = Math.round(el.clientWidth);\r
      if (w > 0) setW(w);\r
      setMeasured(true);\r
    };\r
    read();\r
    const ro = new ResizeObserver(read);\r
    ro.observe(el);\r
    return () => ro.disconnect();\r
  }, [n]);\r
\r
  // Draw-in: the server renders the finished chart. Only after this effect\r
  // arms it does it hide, and it draws in once it scrolls into view.\r
  const hasData = n > 0;\r
  useLayoutEffect(() => {\r
    const root = rootRef.current;\r
    if (!root || !hasData || typeof IntersectionObserver === 'undefined') return;\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    root.setAttribute('data-anim', 'armed');\r
    const io = new IntersectionObserver(\r
      (entries) => {\r
        if (!entries.some((e) => e.isIntersecting)) return;\r
        void root.getBoundingClientRect();\r
        root.setAttribute('data-anim', 'play');\r
        io.disconnect();\r
      },\r
      { threshold: 0.25 },\r
    );\r
    io.observe(root);\r
    return () => {\r
      io.disconnect();\r
      root.removeAttribute('data-anim');\r
    };\r
  }, [hasData]);\r
\r
  useEffect(() => () => window.clearTimeout(timer.current), []);\r
\r
  const go = (i) => {\r
    const next = clamp(i, 0, n - 1);\r
    setPicked(next);\r
    setScrub(true);\r
    // Throttled: only the point the user settles on is read out.\r
    window.clearTimeout(timer.current);\r
    timer.current = window.setTimeout(() => setLive(announce(next)), 320);\r
  };\r
\r
  const indexAt = (clientX) => {\r
    const el = plotRef.current;\r
    if (!el) return active;\r
    const rect = el.getBoundingClientRect();\r
    const px = ((clientX - rect.left) / (rect.width || 1)) * W;\r
    if (type === 'bar') return Math.floor(px / data.band);\r
    return n <= 1 ? 0 : Math.round(((px - PAD_X) / (W - PAD_X * 2)) * (n - 1));\r
  };\r
\r
  const onPointerDown = (e) => {\r
    if (!n || (e.pointerType === 'mouse' && e.button !== 0)) return;\r
    if (e.pointerType !== 'mouse') {\r
      try {\r
        e.currentTarget.setPointerCapture(e.pointerId);\r
        capture.current = e.pointerId;\r
      } catch {\r
        capture.current = -1;\r
      }\r
    }\r
    go(indexAt(e.clientX));\r
  };\r
  const onPointerMove = (e) => {\r
    if (!n) return;\r
    if (e.pointerType === 'mouse' || capture.current === e.pointerId) {\r
      const i = clamp(indexAt(e.clientX), 0, n - 1);\r
      if (i !== active || !scrub) go(i);\r
    }\r
  };\r
  const onPointerEnd = (e) => {\r
    if (capture.current !== e.pointerId) return;\r
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);\r
    capture.current = -1;\r
  };\r
  const onPointerLeave = (e) => {\r
    if (e.pointerType === 'mouse' && document.activeElement !== e.currentTarget) setScrub(false);\r
  };\r
\r
  const onKeyDown = (e) => {\r
    if (!n) return;\r
    const page = Math.max(1, Math.round(n / 10));\r
    const moves = {\r
      ArrowRight: active + 1,\r
      ArrowUp: active + 1,\r
      ArrowLeft: active - 1,\r
      ArrowDown: active - 1,\r
      Home: 0,\r
      End: n - 1,\r
      PageUp: active + page,\r
      PageDown: active - page,\r
    };\r
    const next = moves[e.key];\r
    if (next === undefined) return;\r
    e.preventDefault();\r
    go(next);\r
  };\r
\r
  const vars = { '--chrev-accent-prop': accent, '--chrev-h': H + 'px' };\r
  const showMarkers = type !== 'bar' && n <= 24;\r
  const tickLabels = data.ticks.map((t) => format(t));\r
  const widest = tickLabels.reduce((a, b) => (b.length > a.length ? b : a), '');\r
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(W / 52))));\r
  const ax = active >= 0 ? data.x(active) : 0;\r
  const tipRight = ax > W / 2;\r
  const summary =\r
    title +\r
    '. ' +\r
    (type === 'bar' ? 'Bar' : type === 'line' ? 'Line' : 'Area') +\r
    ' chart of ' +\r
    allSeries.map((s) => s.name).join(', ') +\r
    (n ? ' over ' + n + ' points, from ' + data.label(0) + ' to ' + data.label(n - 1) + '.' : '.') +\r
    (noteText ? ' ' + noteText + '.' : '') +\r
    ' All values are in the table that follows.';\r
  const groupW = data.band * 0.72;\r
  const slot = allSeries.length ? groupW / allSeries.length : groupW;\r
\r
  return (\r
    <figure\r
      ref={rootRef}\r
      className={'cg-chrev ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      data-type={type}\r
      style={vars}\r
    >\r
      <figcaption className="cg-chrev__cap">\r
        <span className="cg-chrev__title">{title}</span>\r
        {noteText && <span className="cg-chrev__note">{noteText}</span>}\r
      </figcaption>\r
      {active >= 0 && (\r
        <div className="cg-chrev__big" aria-hidden="true">\r
          <span className="cg-chrev__big-value">{format(data.rows[0]?.[active] ?? 0)}</span>\r
          <span className="cg-chrev__big-label">{data.label(active) + ' · ' + (allSeries[0]?.name ?? '')}</span>\r
        </div>\r
      )}\r
      {n > 0 && (\r
        <ul className="cg-chrev__legend" aria-label="Legend">\r
          {allSeries.map((s, k) => (\r
            <li key={k} className="cg-chrev__key" style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' }}>\r
              <svg\r
                className="cg-chrev__swatch"\r
                viewBox="0 0 28 12"\r
                width="28"\r
                height="12"\r
                aria-hidden="true"\r
                focusable="false"\r
              >\r
                {type === 'bar' ? (\r
                  <rect\r
                    className="cg-chrev__key-bar"\r
                    data-k={k}\r
                    x="5"\r
                    y="1"\r
                    width="18"\r
                    height="10"\r
                    rx="2"\r
                    style={k === 1 ? { fill: 'url(#' + sid + '-hatch)' } : undefined}\r
                  />\r
                ) : (\r
                  <>\r
                    <line\r
                      className="cg-chrev__line"\r
                      x1="1"\r
                      y1="6"\r
                      x2="27"\r
                      y2="6"\r
                      strokeDasharray={DASHES[k] || undefined}\r
                    />\r
                    <Marker shape={k} x={14} y={6} size={3.2} className="cg-chrev__marker" />\r
                  </>\r
                )}\r
              </svg>\r
              <span className="cg-chrev__key-name">{s.name}</span>\r
            </li>\r
          ))}\r
        </ul>\r
      )}\r
      <div className="cg-chrev__frame">\r
        <div className="cg-chrev__yaxis" aria-hidden="true">\r
          <span className="cg-chrev__sizer">{widest}</span>\r
          {n > 0 &&\r
            data.ticks.map((t, i) => (\r
              <span key={i} className="cg-chrev__ytick" style={{ top: r2(data.y(t)) + 'px' }}>\r
                {tickLabels[i]}\r
              </span>\r
            ))}\r
        </div>\r
        {n === 0 ? (\r
          <p className="cg-chrev__empty">No data to show.</p>\r
        ) : (\r
          <div\r
            ref={plotRef}\r
            className="cg-chrev__plot"\r
            role="slider"\r
            tabIndex={0}\r
            aria-label={title + ', move through points'}\r
            aria-orientation="horizontal"\r
            aria-valuemin={1}\r
            aria-valuemax={n}\r
            aria-valuenow={active + 1}\r
            aria-valuetext={data.label(active) + ': ' + readout(active)}\r
            aria-describedby={sid + '-sum ' + sid + '-hint'}\r
            data-scrub={scrub || undefined}\r
            onKeyDown={onKeyDown}\r
            onFocus={() => setScrub(true)}\r
            onBlur={() => setScrub(false)}\r
            onPointerDown={onPointerDown}\r
            onPointerMove={onPointerMove}\r
            onPointerUp={onPointerEnd}\r
            onPointerCancel={onPointerEnd}\r
            onPointerLeave={onPointerLeave}\r
          >\r
            <svg\r
              className="cg-chrev__svg"\r
              viewBox={'0 0 ' + W + ' ' + H}\r
              width="100%"\r
              height={H}\r
              preserveAspectRatio="none"\r
              aria-hidden="true"\r
              focusable="false"\r
            >\r
              <defs>\r
                <linearGradient id={sid + '-fill'} x1="0" y1="0" x2="0" y2="1">\r
                  <stop className="cg-chrev__stop-a" offset="0" />\r
                  <stop className="cg-chrev__stop-b" offset="1" />\r
                </linearGradient>\r
                <pattern\r
                  id={sid + '-hatch'}\r
                  width="6"\r
                  height="6"\r
                  patternUnits="userSpaceOnUse"\r
                  patternTransform="rotate(45)"\r
                >\r
                  <rect className="cg-chrev__hatch-bg" width="6" height="6" />\r
                  <line className="cg-chrev__hatch" x1="0" y1="0" x2="0" y2="6" />\r
                </pattern>\r
                <clipPath id={sid + '-wipe'}>\r
                  <rect className="cg-chrev__wipe" x="0" y="0" width={W} height={H} />\r
                </clipPath>\r
              </defs>\r
              {data.ticks.map((t, i) => (\r
                <line\r
                  key={i}\r
                  className="cg-chrev__grid"\r
                  data-zero={t === 0 || undefined}\r
                  x1="0"\r
                  x2={W}\r
                  y1={r2(data.y(t))}\r
                  y2={r2(data.y(t))}\r
                  vectorEffect={measured ? undefined : 'non-scaling-stroke'}\r
                />\r
              ))}\r
              {type === 'bar' && scrub && (\r
                <rect\r
                  className="cg-chrev__band"\r
                  x={r2(data.band * active)}\r
                  y={PAD_T - 6}\r
                  width={r2(data.band)}\r
                  height={H - PAD_T - PAD_B + 6}\r
                />\r
              )}\r
              {type === 'bar' ? (\r
                <g>\r
                  {data.rows.map((row, k) =>\r
                    row.map((v, i) => {\r
                      const y0 = data.y(Math.max(v, 0));\r
                      const h = Math.max(Math.abs(data.y(v) - data.base), v === 0 ? 0 : 1);\r
                      return (\r
                        <rect\r
                          key={k + '-' + i}\r
                          className="cg-chrev__bar"\r
                          data-k={k}\r
                          data-neg={v < 0 || undefined}\r
                          x={r2(data.x(i) - groupW / 2 + k * slot + 1)}\r
                          y={r2(v < 0 ? data.base : y0)}\r
                          width={r2(Math.max(1, slot - 2))}\r
                          height={r2(h)}\r
                          rx={Math.min(3, slot / 4)}\r
                          style={{\r
                            '--c': 'var(--chrev-s' + (k + 1) + ')',\r
                            '--d': Math.round(i * Math.min(45, 700 / n)) + 'ms',\r
                            fill: k === 1 ? 'url(#' + sid + '-hatch)' : undefined,\r
                          }}\r
                        />\r
                      );\r
                    }),\r
                  )}\r
                </g>\r
              ) : (\r
                <g clipPath={'url(#' + sid + '-wipe)'}>\r
                  {data.area && <path className="cg-chrev__area" d={data.area} fill={'url(#' + sid + '-fill)'} />}\r
                  {data.lines.map((d, k) => (\r
                    <g key={k} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' }}>\r
                      {n > 1 && (\r
                        <path\r
                          className="cg-chrev__line"\r
                          d={d}\r
                          strokeDasharray={DASHES[k] || undefined}\r
                          vectorEffect={measured ? undefined : 'non-scaling-stroke'}\r
                        />\r
                      )}\r
                      {(showMarkers || n === 1) &&\r
                        (data.rows[k] ?? []).map((v, i) => (\r
                          <Marker\r
                            key={i}\r
                            shape={k}\r
                            x={data.x(i)}\r
                            y={data.y(v)}\r
                            size={3.4}\r
                            className="cg-chrev__marker"\r
                          />\r
                        ))}\r
                    </g>\r
                  ))}\r
                </g>\r
              )}\r
              {type !== 'bar' && scrub && (\r
                <g className="cg-chrev__cursor">\r
                  <line className="cg-chrev__cursor-line" x1={r2(ax)} x2={r2(ax)} y1={PAD_T - 6} y2={H - PAD_B} />\r
                  {data.rows.map((row, k) => (\r
                    <g key={k} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' }}>\r
                      <Marker shape={k} x={ax} y={data.y(row[active] ?? 0)} size={5.2} className="cg-chrev__dot" />\r
                    </g>\r
                  ))}\r
                </g>\r
              )}\r
            </svg>\r
            {scrub && (\r
              <div\r
                className="cg-chrev__tip"\r
                aria-hidden="true"\r
                style={\r
                  tipRight\r
                    ? { right: r2(((W - ax) / W) * 100) + '%', marginRight: 12 }\r
                    : { left: r2((ax / W) * 100) + '%', marginLeft: 12 }\r
                }\r
              >\r
                <span className="cg-chrev__tip-label">{data.label(active)}</span>\r
                {data.rows.map((row, k) => (\r
                  <span key={k} className="cg-chrev__tip-row" style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' }}>\r
                    <span className="cg-chrev__tip-key" data-k={k} />\r
                    <span className="cg-chrev__tip-name">{allSeries[k]?.name}</span>\r
                    <span className="cg-chrev__tip-value">{format(row[active] ?? 0)}</span>\r
                  </span>\r
                ))}\r
              </div>\r
            )}\r
          </div>\r
        )}\r
        <span aria-hidden="true" />\r
        {n > 0 && (\r
          <div className="cg-chrev__xaxis" aria-hidden="true">\r
            {Array.from({ length: n }, (_, i) =>\r
              (n - 1 - i) % every === 0 ? (\r
                <span\r
                  key={i}\r
                  className="cg-chrev__xtick"\r
                  data-edge={i === 0 && type !== 'bar' ? 'start' : i === n - 1 && type !== 'bar' ? 'end' : undefined}\r
                  data-on={(scrub && i === active) || undefined}\r
                  style={{\r
                    left: r2((data.x(i) / W) * 100) + '%',\r
                    maxWidth: Math.round(Math.max(36, (W / n) * every - 6)) + 'px',\r
                  }}\r
                >\r
                  {data.label(i)}\r
                </span>\r
              ) : null,\r
            )}\r
          </div>\r
        )}\r
      </div>\r
      <p id={sid + '-sum'} className="cg-chrev__sr">\r
        {summary}\r
      </p>\r
      <p id={sid + '-hint'} className="cg-chrev__sr">\r
        Use the arrow keys to move between points, Page Up and Page Down to move by a tenth, Home and End to jump to the\r
        first or last point.\r
      </p>\r
      {n > 0 && (\r
        <table className="cg-chrev__sr">\r
          <caption>{title + (noteText ? ' (' + noteText + ')' : '')}</caption>\r
          <thead>\r
            <tr>\r
              <th scope="col">Point</th>\r
              {allSeries.map((s, k) => (\r
                <th key={k} scope="col">\r
                  {s.name}\r
                </th>\r
              ))}\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {Array.from({ length: n }, (_, i) => (\r
              <tr key={i}>\r
                <th scope="row">{data.label(i)}</th>\r
                {data.rows.map((row, k) => (\r
                  <td key={k}>{format(row[i] ?? 0)}</td>\r
                ))}\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      )}\r
      <div className="cg-chrev__sr" role="status" aria-live="polite" aria-atomic="true">\r
        {live}\r
      </div>\r
    </figure>\r
  );\r
}\r
`;export{e as default};