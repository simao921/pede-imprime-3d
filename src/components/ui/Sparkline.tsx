import { cn } from '@/lib/cn';

export function Sparkline({
  data,
  width = 160,
  height = 40,
  color = '#ff7a2b',
  fill = 'rgba(255,122,43,0.15)',
  className,
}: {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fill?: string;
  className?: string;
}) {
  if (data.length === 0) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1 || 1);
  const points = data.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / range) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const linePath = `M ${points.join(' L ')}`;
  const areaPath = `${linePath} L ${width},${height} L 0,${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={cn('w-full', className)}
      aria-hidden
    >
      <path d={areaPath} fill={fill} />
      <path d={linePath} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BarChart({
  data,
  labels,
  height = 160,
  color = '#ff5c00',
  className,
}: {
  data: number[];
  labels?: string[];
  height?: number;
  color?: string;
  className?: string;
}) {
  const max = Math.max(...data, 1);
  return (
    <div className={cn('flex items-end gap-2', className)} style={{ height }}>
      {data.map((v, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-1">
          <div
            className="w-full rounded-t-md transition"
            style={{
              height: `${(v / max) * (height - 24)}px`,
              background: `linear-gradient(180deg, ${color} 0%, rgba(184,57,0,0.6) 100%)`,
            }}
          />
          {labels?.[i] && <span className="text-[10px] text-ink-300">{labels[i]}</span>}
        </div>
      ))}
    </div>
  );
}
