import { useId, useState, type PointerEvent } from "react";
import { useElementWidth } from "@/shared/lib";
import { cLineChart as styles } from "@/shared/styles";
import { bandPath, linePath } from "./smooth-path";

export interface LineSeries {
  id: string;
  label: string;
  values: number[];
  color: string;
}

interface LineChartProps {
  /** X-axis categories, one per value. */
  labels: string[];
  series: LineSeries;
  /** Compared period; the gap to `series` is hatched. */
  compare?: LineSeries;
  height?: number;
  /** Gap between Y ticks; the max is rounded up to it. */
  yStep: number;
  formatTick?: (value: number) => string;
  formatValue?: (value: number) => string;
  ariaLabel?: string;
}

const PAD = { top: 10, right: 2, bottom: 38, left: 36 };

const anchorOf = (i: number, count: number) => {
  if (count > 1 && i === 0) return "start";
  if (count > 1 && i === count - 1) return "end";
  return "middle";
};

export const LineChart = ({
  labels,
  series,
  compare,
  height = 226,
  yStep,
  formatTick = String,
  formatValue = String,
  ariaLabel,
}: LineChartProps) => {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const hatchId = useId();

  const lines = compare ? [compare, series] : [series]; // primary is drawn on top
  const maxValue = Math.max(...lines.flatMap((s) => s.values), 0);
  const yMax = Math.max(yStep, Math.ceil(maxValue / yStep) * yStep);
  const ticks = Array.from({ length: Math.round(yMax / yStep) + 1 }, (_, i) => i * yStep);

  const plotWidth = Math.max(0, width - PAD.left - PAD.right);
  const plotHeight = height - PAD.top - PAD.bottom;
  const lastIndex = labels.length - 1;
  const x = (i: number) => PAD.left + (lastIndex > 0 ? (plotWidth * i) / lastIndex : plotWidth / 2);
  const y = (v: number) => PAD.top + plotHeight * (1 - v / yMax);
  const pointsOf = (s: LineSeries) => s.values.map((v, i) => ({ x: x(i), y: y(v) }));

  const handleMove = (e: PointerEvent<SVGSVGElement>) => {
    const offset = e.clientX - e.currentTarget.getBoundingClientRect().left - PAD.left;
    const index = lastIndex > 0 ? Math.round((offset / plotWidth) * lastIndex) : 0;
    setActive(Math.min(lastIndex, Math.max(0, index)));
  };

  return (
    <div ref={ref} className={styles.root} style={{ height }}>
      {width > 0 && (
        <svg
          width={width}
          height={height}
          role="img"
          aria-label={ariaLabel}
          onPointerMove={handleMove}
          onPointerDown={handleMove}
          onPointerLeave={() => setActive(null)}
        >
          <defs>
            <pattern
              id={hatchId}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line className={styles.hatch} x1="0" x2="0" y1="0" y2="6" />
            </pattern>
          </defs>

          {ticks.map((tick) => (
            <g key={tick}>
              <line
                className={tick === 0 ? styles.axis : styles.grid}
                x1={PAD.left}
                x2={PAD.left + plotWidth}
                y1={y(tick)}
                y2={y(tick)}
              />
              <text className={styles.tick} x={PAD.left - 9} y={y(tick)} textAnchor="end">
                {formatTick(tick)}
              </text>
            </g>
          ))}

          {labels.map((label, i) => (
            <text
              key={label}
              className={styles.tick}
              x={x(i)}
              y={height - 17}
              textAnchor={anchorOf(i, labels.length)}
            >
              {label}
            </text>
          ))}

          {compare && (
            <path
              className={styles.band}
              d={bandPath(pointsOf(series), pointsOf(compare))}
              fill={`url(#${hatchId})`}
              fillRule="evenodd"
            />
          )}

          {active !== null && (
            <line
              className={styles.activeLine}
              x1={x(active)}
              x2={x(active)}
              y1={PAD.top}
              y2={PAD.top + plotHeight}
            />
          )}

          {lines.map((s) => (
            <path
              key={s.id}
              className={styles.line}
              pathLength={1}
              stroke={s.color}
              d={linePath(pointsOf(s))}
            />
          ))}

          {active !== null &&
            lines.map((s) => (
              <circle key={s.id} cx={x(active)} cy={y(s.values[active])} r={3.5} fill={s.color} />
            ))}
        </svg>
      )}

      {active !== null && (
        <div
          className={styles.tooltip}
          style={{
            left: x(active),
            top: PAD.top,
            transform: `translateX(${active > 0 ? "calc(-100% - 13px)" : "13px"})`,
          }}
        >
          {[series, ...(compare ? [compare] : [])].map((s) => (
            <p key={s.id} className={styles.tooltipRow}>
              <span className={styles.tooltipMark} style={{ background: s.color }} />
              {formatValue(s.values[active])}
            </p>
          ))}
          {compare && (
            <p className={styles.tooltipRow}>
              <span className={styles.tooltipHatch} />
              {formatValue(series.values[active] - compare.values[active])}
            </p>
          )}
          <p className={styles.tooltipLabel}>{labels[active]}</p>
        </div>
      )}
    </div>
  );
};
