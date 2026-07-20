'use client';

import { useState } from 'react';
import { Bell, Check } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '@/lib/mockUserData';

const KIND_TONE: Record<string, string> = {
  order: 'text-brand-300 bg-brand-500/10',
  promo: 'text-amber-300 bg-amber-500/10',
  system: 'text-sky-300 bg-sky-500/10',
};

export function NotificationsView() {
  const [list, setList] = useState(MOCK_NOTIFICATIONS);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">Notificações</h2>
          <p className="mt-1 text-sm text-ink-200">Atualizações de encomendas, promoções e sistema.</p>
        </div>
        <button
          type="button"
          onClick={() => setList((prev) => prev.map((n) => ({ ...n, read: true })))}
          className="btn-ghost"
        >
          <Check size={14} /> Marcar todas como lidas
        </button>
      </header>

      <ul className="rounded-3xl border border-white/8 bg-ink-900/50 divide-y divide-white/6">
        {list.map((n) => (
          <li key={n.id} className="flex items-start gap-4 p-5">
            <span className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl ring-1 ring-white/8 ${KIND_TONE[n.kind] ?? ''}`}>
              <Bell size={14} />
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <div className={`font-medium ${n.read ? 'text-ink-100' : 'text-white'}`}>{n.title}</div>
                {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />}
              </div>
              <div className="mt-0.5 text-sm text-ink-200">{n.body}</div>
              <div className="mt-1 text-xs text-ink-300">
                {new Date(n.createdAt).toLocaleString('pt-PT')}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
