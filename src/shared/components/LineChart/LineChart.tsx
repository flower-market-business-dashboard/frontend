import { useState, type MouseEvent } from "react";
import { useElementWidth } from "@/shared/lib";
import styles from "./LineChart.module.css";

export interface LineSeries {
  id: string;
  label: string;
  values: number[];
  color: string;
}

interface LineChartProps {
  /** X-axis categories, one per value. */
  labels: string[];
  /** The first series is the primary one (drawn on top, annotated). */
  series: LineSeries[];
  height?: number;
  /** Gap between Y ticks; the max is rounded up to it. */
  yStep: number;
  formatTick?: (value: number) => string;
  formatValue?: (value: number) => string;
  /** Indices of primary-series points that get a value label. */
  annotate?: number[];
  /** Vertical reference line, e.g. a holiday. */
  marker?: { index: number; label: string };
  ariaLabel?: string;
}

const PAD = { top: 24, right: 64, bottom: 30, left: 44 };

/** Keep in sync with --line-draw in LineChart.module.css. */
const DRAW_MS = 900;

export const LineChart = ({
  labels,
  series,
  height = 220,
  yStep,
  formatTick = String,
  formatValue = String,
  annotate = [],
  marker,
  ariaLabel,
}: LineChartProps) => {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [hovered, setHovered] = useState<number | null>(null);

  const maxValue = Math.max(...series.flatMap((s) => s.values), 0);
  const yMax = Math.max(yStep, Math.ceil(maxValue / yStep) * yStep);
  const ticks = Array.from({ length: yMax / yStep + 1 }, (_, i) => i * yStep);

  const plotWidth = Math.max(0, width - PAD.left - PAD.right);
  const plotHeight = height - PAD.top - PAD.bottom;
  const band = plotWidth / Math.max(labels.length, 1);
  const x = (i: number) => PAD.left + band * (i + 0.5);
  const y = (v: number) => PAD.top + plotHeight * (1 - v / yMax);

  const handleMove = (e: MouseEvent<SVGSVGElement>) => {
    const left = e.currentTarget.getBoundingClientRect().left;
    const index = Math.floor((e.clientX - left - PAD.left) / band);
    setHovered(index >= 0 && index < labels.length ? index : null);
  };

  const primary = series[0];
  const drawOrder = [...series].reverse();

  return (
    <div ref={ref} className={styles.root} style={{ height }}>
      {width > 0 && (
        <svg
          width={width}
          height={height}
          role="img"
          aria-label={ariaLabel}
          onMouseMove={handleMove}
          onMouseLeave={() => setHovered(null)}
        >
          {ticks.map((tick) => (
            <g key={tick}>
              <line
                className={styles.grid}
                x1={PAD.left}
                x2={PAD.left + plotWidth}
                y1={y(tick)}
                y2={y(tick)}
              />
              <text className={styles.tick} x={PAD.left - 10} y={y(tick)} textAnchor="end">
                {formatTick(tick)}
              </text>
            </g>
          ))}

          {labels.map((label, i) => (
            <text key={label} className={styles.tick} x={x(i)} y={height - 8} textAnchor="middle">
              {label}
            </text>
          ))}

          {marker && (
            <g>
              <line
                className={styles.marker}
                x1={x(marker.index) + band * 0.15}
                x2={x(marker.index) + band * 0.15}
                y1={PAD.top - 6}
                y2={PAD.top + plotHeight}
              />
              <text
                className={styles.tick}
                x={x(marker.index) + band * 0.15}
                y={PAD.top - 12}
                textAnchor="middle"
              >
                {marker.label}
              </text>
            </g>
          )}

          {hovered !== null && (
            <line
              className={styles.hoverLine}
              x1={x(hovered)}
              x2={x(hovered)}
              y1={PAD.top}
              y2={PAD.top + plotHeight}
            />
          )}

          {drawOrder.map((s) => (
            <g key={s.id}>
              <polyline
                className={styles.line}
                pathLength={1}
                stroke={s.color}
                points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
              />
              {s.values.map((v, i) => (
                <circle
                  key={i}
                  className={styles.point}
                  cx={x(i)}
                  cy={y(v)}
                  r={hovered === i ? 5 : 4}
                  fill={s.color}
                  style={{
                    animationDelay: `${(DRAW_MS * i) / Math.max(s.values.length - 1, 1)}ms`,
                  }}
                />
              ))}
            </g>
          ))}

          {primary &&
            annotate.map((i) => {
              const isLast = i === primary.values.length - 1;
              return (
                <text
                  key={i}
                  className={styles.annotation}
                  x={x(i) + (isLast ? 10 : -10)}
                  y={y(primary.values[i]) + 4}
                  textAnchor={isLast ? "start" : "end"}
                >
                  {formatValue(primary.values[i])}
                </text>
              );
            })}
        </svg>
      )}

      {hovered !== null && (
        <div
          className={styles.tooltip}
          style={{
            left: x(hovered),
            top: PAD.top,
            transform: `translateX(${hovered >= labels.length / 2 ? "calc(-100% - 12px)" : "12px"})`,
          }}
        >
          <p className={styles.tooltipTitle}>{labels[hovered]}</p>
          {series.map((s) => (
            <p key={s.id} className={styles.tooltipRow}>
              <span className={styles.tooltipDot} style={{ background: s.color }} />
              {s.label}
              <strong>{formatValue(s.values[hovered])}</strong>
            </p>
          ))}
        </div>
      )}
    </div>
  );
};
