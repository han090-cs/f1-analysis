// Editorial line charts as real DOM/SVG: horizontal gridlines only, direct
// driver-code labels at line ends (de-overlapped), gaps for missing data,
// tap/hover readout. Scales always derive from the plotted data.
import { useEffect, useMemo, useRef, useState } from "react";

export interface ChartSeries {
  id: string;
  code: string;
  color: string;
  points: { x: number; y: number | null }[];
}

interface Props {
  series: ChartSeries[];
  yFormat: (v: number) => string;
  xLabel: string;
  reversedY?: boolean;
  yMin?: number;
  height?: number;
  ariaLabel: string;
  /** When set, a PNG export button is shown above the chart. */
  exportName?: string;
  exportLabel?: string;
}

/** Serialize an SVG element to a downloadable PNG (owned, client-side). */
export function exportSvgPng(svg: SVGSVGElement, name: string): void {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const vb = (svg.getAttribute("viewBox") ?? "0 0 800 400").split(/\s+/).map(Number);
  const w = Math.max(200, vb[2] ?? 800);
  const h = Math.max(120, vb[3] ?? 400);
  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  const bg =
    getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#121110";
  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", String(vb[0] ?? 0));
  rect.setAttribute("y", String(vb[1] ?? 0));
  rect.setAttribute("width", String(w));
  rect.setAttribute("height", String(h));
  rect.setAttribute("fill", bg);
  clone.insertBefore(rect, clone.firstChild);
  const xml = new XMLSerializer().serializeToString(clone);
  const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
  const img = new Image();
  img.onload = () => {
    const scale = 2;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const g = canvas.getContext("2d");
    if (g) {
      g.fillStyle = bg;
      g.fillRect(0, 0, canvas.width, canvas.height);
      g.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${name}.png`;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }, "image/png");
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

function niceTicks(min: number, max: number, count = 5): number[] {
  if (min === max) return [min];
  const span = max - min;
  const step0 = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const norm = step0 / mag;
  const step = (norm >= 5 ? 5 : norm >= 2 ? 2 : 1) * mag;
  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + step * 0.001; v += step) ticks.push(v);
  return ticks;
}

export function LineChart({
  series,
  yFormat,
  xLabel,
  reversedY = false,
  yMin,
  height = 300,
  ariaLabel,
  exportName,
  exportLabel,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(() =>
    typeof window === "undefined" ? 720 : Math.max(300, Math.min(980, window.innerWidth - 32)),
  );
  const [hoverX, setHoverX] = useState<number | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth > 0) setWidth(el.clientWidth);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const geom = useMemo(() => {
    // Non-finite values (NaN/Infinity from a computed series) are gaps,
    // never plotted: one NaN used to poison the domain or break the
    // polyline so a whole line vanished.
    const finite = (v: number | null): v is number => v !== null && Number.isFinite(v);
    const allX = series.flatMap((s) =>
      s.points.filter((p) => finite(p.y) && Number.isFinite(p.x)).map((p) => p.x),
    );
    const allY = series.flatMap((s) => s.points.map((p) => p.y).filter(finite));
    if (allX.length === 0 || allY.length === 0) return null;
    const xMin = Math.min(...allX);
    const xMax = Math.max(...allX);
    let yLo = Math.min(...allY);
    let yHi = Math.max(...allY);
    if (yMin !== undefined && Number.isFinite(yMin)) yLo = Math.min(yLo, yMin);
    // Pad BOTH ends of the domain (audit: lines sat on / below the
    // bottom axis). Reversed (position) charts pad by half a place so
    // P1 and the last car are never clipped by the plot edge; other
    // charts pad 8% of span, with a floor for near-flat series.
    const span = yHi - yLo;
    if (reversedY) {
      yLo = Math.max(0.4, yLo - 0.6);
      yHi += 0.6;
    } else {
      const pad = Math.max(span * 0.08, Math.abs(yHi) * 0.01, 1e-6) || 1;
      yLo -= pad;
      yHi += pad;
    }
    if (!(yHi > yLo)) { yLo -= 0.5; yHi += 0.5; }
    // Size the left margin to the longest y label: fixed 54px clipped
    // lap-time labels ("1:31.500" rendered as ":31.500").
    const labelChars = Math.max(
      yFormat(yLo).length,
      yFormat(yHi).length,
      yFormat((yLo + yHi) / 2).length,
    );
    const m = { l: Math.min(96, Math.max(54, labelChars * 7 + 16)), r: 58, t: 14, b: 30 };
    const iw = Math.max(80, width - m.l - m.r);
    const ih = height - m.t - m.b;
    // Clamp into the plot box (2px inset for the stroke): even a
    // point outside the padded domain stays visible on the edge
    // instead of drawing below the axis / outside the SVG.
    const clampX = (v: number) => Math.min(m.l + iw - 2, Math.max(m.l + 2, v));
    const clampY = (v: number) => Math.min(m.t + ih - 2, Math.max(m.t + 2, v));
    const sx = (x: number) =>
      clampX(m.l + (xMax === xMin ? iw / 2 : ((x - xMin) / (xMax - xMin)) * iw));
    const sy = (y: number) =>
      clampY(
        reversedY
          ? m.t + ((y - yLo) / (yHi - yLo)) * ih
          : m.t + ih - ((y - yLo) / (yHi - yLo)) * ih,
      );
    return { xMin, xMax, yLo, yHi, m, iw, ih, sx, sy };
  }, [series, width, height, reversedY, yMin, yFormat]);

  if (!geom) return null;
  const { xMin, xMax, yLo, yHi, m, sx, sy } = geom;
  const yTicks = reversedY
    ? Array.from(
        { length: Math.max(0, Math.floor(yHi) - Math.ceil(yLo) + 1) },
        (_, i) => Math.ceil(yLo) + i,
      ).filter((_, i, arr) => arr.length <= 11 || i % Math.ceil(arr.length / 11) === 0)
    : niceTicks(yLo, yHi, 5).filter((v) => v >= yLo && v <= yHi);
  const xTicks = niceTicks(xMin, xMax, 6).filter((v) => v >= xMin && v <= xMax);

  // End labels with de-overlap.
  const ends = series
    .map((s) => {
      const last = [...s.points].reverse().find((p) => p.y !== null);
      return last && last.y !== null
        ? { s, x: sx(last.x), y: sy(last.y), labelY: sy(last.y) }
        : null;
    })
    .filter((e): e is NonNullable<typeof e> => e !== null)
    .sort((a, b) => a.labelY - b.labelY);
  // De-overlap, then fit inside the plot: with 20 drivers the old
  // forward-only pass pushed the last labels below the axis / out of
  // the SVG. Compress spacing when needed and clamp both ends.
  const labelTop = m.t + 6;
  const labelBottom = height - m.b - 2;
  const spacing =
    ends.length > 1
      ? Math.min(15, Math.max(9, (labelBottom - labelTop) / (ends.length - 1)))
      : 15;
  for (let i = 1; i < ends.length; i++) {
    const prev = ends[i - 1];
    const cur = ends[i];
    if (prev && cur && cur.labelY - prev.labelY < spacing) cur.labelY = prev.labelY + spacing;
  }
  for (let i = ends.length - 1; i >= 0; i--) {
    const cur = ends[i];
    if (!cur) continue;
    cur.labelY = Math.min(cur.labelY, labelBottom - (ends.length - 1 - i) * spacing);
    if (i > 0) {
      const prev = ends[i - 1];
      if (prev && prev.labelY > cur.labelY - spacing) prev.labelY = cur.labelY - spacing;
    }
  }
  for (const e of ends) e.labelY = Math.min(labelBottom, Math.max(labelTop, e.labelY));

  const hoverRows =
    hoverX === null
      ? []
      : series
          .map((s) => {
            let best: { x: number; y: number } | null = null;
            for (const p of s.points) {
              if (p.y === null || !Number.isFinite(p.y)) continue;
              if (!best || Math.abs(p.x - hoverX) < Math.abs(best.x - hoverX)) {
                best = { x: p.x, y: p.y };
              }
            }
            return best ? { s, ...best } : null;
          })
          .filter((r): r is NonNullable<typeof r> => r !== null)
          .sort((a, b) => (reversedY ? a.y - b.y : b.y - a.y));

  const onPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * width;
    const frac = (px - m.l) / geom.iw;
    if (frac < -0.02 || frac > 1.02) {
      setHoverX(null);
      return;
    }
    setHoverX(xMin + Math.min(1, Math.max(0, frac)) * (xMax - xMin));
  };

  return (
    <div ref={wrapRef} className="relative w-full">
      {exportName && (
        <div className="flex justify-end">
          <button
            type="button"
            className="text-link text-sm"
            aria-label={`${exportLabel ?? "PNG"} — ${ariaLabel}`}
            onClick={() => {
              if (svgRef.current) exportSvgPng(svgRef.current, exportName);
            }}
          >
            {exportLabel ?? "PNG"}
          </button>
        </div>
      )}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={height}
        role="img"
        aria-label={ariaLabel}
        className="block max-w-full touch-pan-y"
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        onPointerLeave={() => setHoverX(null)}
      >
        {yTicks.map((v) => (
          <g key={v}>
            <line x1={m.l} x2={width - m.r} y1={sy(v)} y2={sy(v)} stroke="#8d887a" strokeOpacity={0.35} strokeWidth={1} />
            <text x={m.l - 8} y={sy(v) + 4} textAnchor="end" fontSize={11} fill="#8d887a" className="tnum">
              {yFormat(v)}
            </text>
          </g>
        ))}
        <line x1={m.l} x2={width - m.r} y1={height - m.b} y2={height - m.b} stroke="#8d887a" strokeOpacity={0.7} strokeWidth={1} />
        {xTicks.map((v) => (
          <text key={v} x={sx(v)} y={height - 8} textAnchor="middle" fontSize={11} fill="#8d887a" className="tnum">
            {Math.round(v)}
          </text>
        ))}
        <text x={width - m.r} y={height - 8} textAnchor="end" fontSize={11} fill="#8d887a" dy={0} dx={44}>
          {xLabel}
        </text>
        {hoverX !== null && (
          <line x1={sx(hoverX)} x2={sx(hoverX)} y1={m.t} y2={height - m.b} stroke="#d63c22" strokeOpacity={0.6} strokeWidth={1} />
        )}
        {series.map((s) => {
          // Split into contiguous non-null segments: missing data is a gap.
          const segments: { x: number; y: number }[][] = [];
          let cur: { x: number; y: number }[] = [];
          for (const p of s.points) {
            if (p.y === null || !Number.isFinite(p.y) || !Number.isFinite(p.x)) {
              if (cur.length) segments.push(cur);
              cur = [];
            } else {
              cur.push({ x: p.x, y: p.y });
            }
          }
          if (cur.length) segments.push(cur);
          return (
            <g key={s.id}>
              {segments.map((seg, i) =>
                seg.length === 1 && seg[0] ? (
                  <circle key={i} cx={sx(seg[0].x)} cy={sy(seg[0].y)} r={2.4} fill={s.color} />
                ) : (
                  <polyline
                    key={i}
                    points={seg.map((p) => `${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(" ")}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={1.8}
                    strokeLinejoin="round"
                  />
                ),
              )}
            </g>
          );
        })}
        {ends.map((e) => (
          <g key={e.s.id}>
            <line x1={e.x + 2} x2={width - m.r + 6} y1={e.y} y2={e.labelY} stroke={e.s.color} strokeOpacity={0.5} strokeWidth={1} />
            <text x={width - m.r + 9} y={e.labelY + 4} fontSize={12} fontWeight={700} fill={e.s.color}>
              {e.s.code}
            </text>
          </g>
        ))}
      </svg>
      {hoverX !== null && hoverRows.length > 0 && (
        <div
          className="pointer-events-none absolute top-0 z-10 border px-3 py-2 text-sm"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            left: sx(hoverX) > width / 2 ? undefined : sx(hoverX) + 10,
            right: sx(hoverX) > width / 2 ? width - sx(hoverX) + 10 : undefined,
          }}
        >
          <div className="eyebrow">
            {xLabel} {Math.round(hoverX)}
          </div>
          {hoverRows.map((r) => (
            <div key={r.s.id} className="flex items-center gap-2">
              <span className="team-bar" style={{ background: r.s.color, height: 12 }} />
              <span className="font-bold">{r.s.code}</span>
              <span className="tnum ml-auto pl-3">{yFormat(r.y)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
