import type { FigureSpec } from '../lib/types';
import { MathText } from './MathText';

const clean = (value: string) => value.replace(/\$/g, '');

const stroke = 'var(--fig-stroke)';
const accent = 'var(--fig-accent)';
const fillSoft = 'var(--fig-fill)';
const labelStyle = { fontSize: 14, fill: 'var(--fig-ink)', fontWeight: 600 } as const;

function Caption({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <figcaption className="figure-caption">
      <MathText text={children} />
    </figcaption>
  );
}

function Triangle({ spec }: { spec: Extract<FigureSpec, { kind: 'triangle' }> }) {
  const A = { x: 50, y: 185 };
  const B = { x: 295, y: 185 };
  const C = { x: 140, y: 40 };
  return (
    <svg viewBox="0 0 340 225" role="img" aria-label="Triangle">
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={fillSoft} stroke={stroke} strokeWidth={2.5} strokeLinejoin="round" />
      {spec.angle && (
        <path d={`M ${C.x + 26} ${C.y + 22} A 30 30 0 0 1 ${C.x + 6} ${C.y + 33}`} fill="none" stroke={accent} strokeWidth={2} />
      )}
      <text x={(A.x + B.x) / 2 - 20} y={A.y + 22} style={labelStyle}>{clean(spec.bottom)}</text>
      <text x={(A.x + C.x) / 2 - 55} y={(A.y + C.y) / 2 + 5} style={labelStyle}>{clean(spec.left)}</text>
      <text x={(B.x + C.x) / 2 + 12} y={(B.y + C.y) / 2} style={labelStyle}>{clean(spec.right)}</text>
    </svg>
  );
}

function RightTriangle({ spec }: { spec: Extract<FigureSpec, { kind: 'righttriangle' }> }) {
  const A = { x: 55, y: 185 };
  const B = { x: 300, y: 185 };
  const C = { x: 55, y: 45 };
  return (
    <svg viewBox="0 0 345 225" role="img" aria-label="Triangle rectangle">
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={fillSoft} stroke={stroke} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={`M ${A.x} ${A.y - 18} L ${A.x + 18} ${A.y - 18} L ${A.x + 18} ${A.y}`} fill="none" stroke={accent} strokeWidth={2} />
      <text x={(A.x + B.x) / 2 - 25} y={A.y + 22} style={labelStyle}>{clean(spec.horizontal)}</text>
      <text x={A.x - 44} y={(A.y + C.y) / 2} style={labelStyle}>{clean(spec.vertical)}</text>
      <text x={(B.x + C.x) / 2 + 10} y={(B.y + C.y) / 2 - 6} style={labelStyle}>{clean(spec.hypotenuse)}</text>
    </svg>
  );
}

function Rectangle({ spec }: { spec: Extract<FigureSpec, { kind: 'rectangle' }> }) {
  return (
    <svg viewBox="0 0 340 210" role="img" aria-label="Rectangle">
      <rect x={55} y={45} width={230} height={120} rx={4} fill={fillSoft} stroke={stroke} strokeWidth={2.5} />
      <text x={165} y={190} style={labelStyle}>{clean(spec.width)}</text>
      <text x={18} y={110} style={labelStyle}>{clean(spec.height)}</text>
    </svg>
  );
}

function CircleFigure({ spec }: { spec: Extract<FigureSpec, { kind: 'circle' }> }) {
  return (
    <svg viewBox="0 0 340 220" role="img" aria-label="Cercle">
      <circle cx={170} cy={110} r={72} fill={fillSoft} stroke={stroke} strokeWidth={2.5} />
      <circle cx={170} cy={110} r={3.5} fill={accent} />
      <line x1={170} y1={110} x2={242} y2={110} stroke={accent} strokeWidth={2} strokeDasharray="5 5" />
      <text x={195} y={100} style={labelStyle}>{clean(spec.radius)}</text>
    </svg>
  );
}

function Parabola({ spec }: { spec: Extract<FigureSpec, { kind: 'parabola' }> }) {
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i <= 120; i += 1) {
    const x = -5 + (10 * i) / 120;
    const y = spec.a * x * x + spec.b * x + spec.c;
    points.push({ x, y });
  }
  const ys = points.map((p) => p.y);
  const min = Math.min(...ys, 0);
  const max = Math.max(...ys, 1);
  const span = max - min || 1;
  const toSvg = (p: { x: number; y: number }) => ({
    x: 30 + ((p.x + 5) / 10) * 280,
    y: 190 - ((p.y - min) / span) * 160,
  });
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toSvg(p).x.toFixed(2)} ${toSvg(p).y.toFixed(2)}`).join(' ');
  const axisY = toSvg({ x: 0, y: 0 }).y;
  return (
    <svg viewBox="0 0 340 210" role="img" aria-label="Parabole">
      <line x1={30} y1={axisY} x2={310} y2={axisY} stroke="var(--fig-axis)" strokeWidth={1.5} />
      <line x1={170} y1={15} x2={170} y2={200} stroke="var(--fig-axis)" strokeWidth={1.5} />
      <path d={path} fill="none" stroke={accent} strokeWidth={3} strokeLinecap="round" />
      <text x={296} y={axisY - 8} style={{ fontSize: 12, fill: 'var(--fig-muted)' }}>x</text>
      <text x={178} y={24} style={{ fontSize: 12, fill: 'var(--fig-muted)' }}>y</text>
    </svg>
  );
}

function Bars({ spec }: { spec: Extract<FigureSpec, { kind: 'bars' }> }) {
  const width = 340;
  const height = 210;
  const max = Math.max(...spec.values.map((v) => v.value), 1);
  const barWidth = Math.min(52, (width - 60) / Math.max(spec.values.length, 1) - 12);
  const gap = (width - 40 - barWidth * spec.values.length) / Math.max(spec.values.length, 1);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Diagramme en barres">
      <line x1={30} y1={170} x2={width - 15} y2={170} stroke="var(--fig-axis)" strokeWidth={1.5} />
      {spec.values.map((item, index) => {
        const barHeight = (item.value / max) * 120;
        const x = 35 + gap / 2 + index * (barWidth + gap);
        return (
          <g key={`${item.label}-${index}`}>
            <rect x={x} y={170 - barHeight} width={barWidth} height={barHeight} rx={5} fill={index % 2 === 0 ? stroke : accent} opacity={0.85} />
            <text x={x + barWidth / 2} y={162 - barHeight} textAnchor="middle" style={{ fontSize: 12, fill: 'var(--fig-ink)', fontWeight: 600 }}>
              {item.value}
            </text>
            <text x={x + barWidth / 2} y={188} textAnchor="middle" style={{ fontSize: 12, fill: 'var(--fig-ink)' }}>
              {item.label}
            </text>
          </g>
        );
      })}
      {spec.unit && <text x={30} y={24} style={{ fontSize: 12, fill: 'var(--fig-muted)' }}>{spec.unit}</text>}
    </svg>
  );
}

function FractionBar({ spec }: { spec: Extract<FigureSpec, { kind: 'fractionbar' }> }) {
  const parts = spec.parts ?? spec.denominator;
  const filled = spec.filled ?? spec.numerator;
  const width = 300;
  const partWidth = width / parts;
  return (
    <svg viewBox="0 0 340 130" role="img" aria-label={`Fraction ${spec.numerator}/${spec.denominator}`}>
      {Array.from({ length: parts }).map((_, index) => (
        <rect
          key={index}
          x={20 + index * partWidth}
          y={30}
          width={partWidth}
          height={60}
          fill={index < filled ? accent : 'var(--fig-empty)'}
          fillOpacity={index < filled ? 0.8 : 1}
          stroke={stroke}
          strokeWidth={1.5}
        />
      ))}
      <text x={170} y={118} textAnchor="middle" style={labelStyle}>
        {spec.numerator}/{spec.denominator}
      </text>
    </svg>
  );
}

function NumberLine({ spec }: { spec: Extract<FigureSpec, { kind: 'numberline' }> }) {
  const width = 320;
  const left = 20;
  const span = spec.max - spec.min || 1;
  const x = (value: number) => left + ((value - spec.min) / span) * width;
  return (
    <svg viewBox="0 0 360 120" role="img" aria-label="Droite graduée">
      <line x1={left - 5} y1={60} x2={left + width + 10} y2={60} stroke="var(--fig-ink)" strokeWidth={2} />
      <polygon points={`${left + width + 18},60 ${left + width + 6},54 ${left + width + 6},66`} fill="var(--fig-ink)" />
      {spec.marks.map((mark, index) => (
        <g key={`${mark.value}-${index}`}>
          <line x1={x(mark.value)} y1={52} x2={x(mark.value)} y2={68} stroke="var(--fig-ink)" strokeWidth={2} />
          <circle cx={x(mark.value)} cy={60} r={4} fill={accent} />
          <text x={x(mark.value)} y={88} textAnchor="middle" style={{ fontSize: 13, fill: 'var(--fig-ink)', fontWeight: 600 }}>
            {mark.label ?? mark.value}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Figure({ spec }: { spec: FigureSpec }) {
  return (
    <figure className="figure">
      {spec.kind === 'triangle' && <Triangle spec={spec} />}
      {spec.kind === 'righttriangle' && <RightTriangle spec={spec} />}
      {spec.kind === 'rectangle' && <Rectangle spec={spec} />}
      {spec.kind === 'circle' && <CircleFigure spec={spec} />}
      {spec.kind === 'parabola' && <Parabola spec={spec} />}
      {spec.kind === 'bars' && <Bars spec={spec} />}
      {spec.kind === 'fractionbar' && <FractionBar spec={spec} />}
      {spec.kind === 'numberline' && <NumberLine spec={spec} />}
      <Caption>{spec.caption}</Caption>
    </figure>
  );
}
