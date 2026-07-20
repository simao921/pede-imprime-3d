import { type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type Column<T> = {
  key: keyof T | string;
  header: ReactNode;
  render?: (row: T) => ReactNode;
  align?: 'left' | 'right' | 'center';
  width?: string;
  className?: string;
};

export function DataTable<T extends { id?: string | number }>({
  columns,
  rows,
  empty = 'Sem registos.',
  className,
}: {
  columns: Column<T>[];
  rows: T[];
  empty?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]', className)}>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-white/8 bg-white/[0.02]">
              {columns.map((c, i) => (
                <th
                  key={i}
                  scope="col"
                  style={c.width ? { width: c.width } : undefined}
                  className={cn(
                    'whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-300',
                    c.align === 'right' && 'text-right',
                    c.align === 'center' && 'text-center',
                    !c.align && 'text-left',
                    c.className,
                  )}
                >
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/6">
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-ink-300">
                  {empty}
                </td>
              </tr>
            )}
            {rows.map((row, i) => (
              <tr key={row.id ?? i} className="transition hover:bg-white/[0.03]">
                {columns.map((c, ci) => {
                  const raw = c.render ? c.render(row) : (row as any)[c.key];
                  return (
                    <td
                      key={ci}
                      className={cn(
                        'px-4 py-3.5 text-[13.5px] text-ink-100',
                        c.align === 'right' && 'text-right',
                        c.align === 'center' && 'text-center',
                        c.className,
                      )}
                    >
                      {raw}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
