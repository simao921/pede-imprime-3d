'use client';

import { Save, Truck, Users, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field, TextArea } from '@/components/ui/Field';
import { Badge } from '@/components/ui/Badge';

export function AdminSettings() {
  return (
    <div className="grid gap-6">
      <header>
        <span className="section-label">Definições</span>
        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">Configuração da loja</h1>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <SettingsCard title="Loja" description="Informação institucional que aparece nas faturas e no rodapé." Icon={Users}>
          <div className="grid gap-4">
            <Field label="Nome da loja" defaultValue="Pede Imprime 3D" />
            <Field label="Slogan" defaultValue="Pede · Imprime · Recebe" />
            <Field label="Email de suporte" defaultValue="ola@pedeimprime3d.pt" />
            <Field label="Telefone" defaultValue="+351 911 000 000" />
            <TextArea label="Morada" defaultValue={'Zona Industrial de Alcochete, Lote 4\n2890-000 Alcochete, Portugal'} rows={3} />
          </div>
        </SettingsCard>

        <SettingsCard title="Envios · CTT Expresso" description="Regras de portes automáticos por peso, valor e código postal." Icon={Truck}>
          <div className="grid gap-4">
            <Field label="Envio grátis a partir de" defaultValue="79" trailing={<span className="text-xs text-ink-300">€</span>} />
            <Field label="Origem (CP)" defaultValue="2890-000" />
            <Field label="Preço base 24h" defaultValue="4.90" trailing={<span className="text-xs text-ink-300">€</span>} />
            <Field label="Kg extra" defaultValue="0.90" trailing={<span className="text-xs text-ink-300">€ / kg</span>} />
            <div>
              <Badge tone="info" size="xs">Integração CTT Expresso</Badge>
              <p className="mt-2 text-xs text-ink-300">
                A camada de integração real está isolada em <code className="rounded bg-white/[0.06] px-1">lib/shipping.ts</code>.
                Basta ligar as credenciais quando disponíveis.
              </p>
            </div>
          </div>
        </SettingsCard>

        <SettingsCard title="Pagamentos" description="Métodos ativos no checkout." Icon={Wallet}>
          <div className="grid gap-3">
            {['MB WAY', 'Cartão de crédito', 'Multibanco', 'Transferência SEPA'].map((m) => (
              <label key={m} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
                <span className="text-sm text-white">{m}</span>
                <Toggle defaultChecked />
              </label>
            ))}
          </div>
        </SettingsCard>

        <SettingsCard title="Impostos" description="Taxas de IVA por região." Icon={Wallet}>
          <div className="grid gap-4">
            <Field label="IVA · Continente" defaultValue="23" trailing={<span className="text-xs text-ink-300">%</span>} />
            <Field label="IVA · Madeira" defaultValue="22" trailing={<span className="text-xs text-ink-300">%</span>} />
            <Field label="IVA · Açores" defaultValue="16" trailing={<span className="text-xs text-ink-300">%</span>} />
          </div>
        </SettingsCard>
      </div>

      <div className="flex items-center justify-end gap-3">
        <Button variant="ghost">Cancelar</Button>
        <Button leading={<Save size={14} />}>Guardar alterações</Button>
      </div>
    </div>
  );
}

function SettingsCard({ title, description, Icon, children }: {
  title: string; description: string; Icon: any; children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/8 bg-ink-900/50 p-6">
      <header className="flex items-start gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/12 text-brand-300 ring-1 ring-brand-500/25">
          <Icon size={14} />
        </span>
        <div>
          <h3 className="font-display text-base font-semibold text-white">{title}</h3>
          <p className="mt-1 text-xs text-ink-300">{description}</p>
        </div>
      </header>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Toggle({ defaultChecked }: { defaultChecked?: boolean }) {
  return (
    <label className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center">
      <input type="checkbox" defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="absolute inset-0 rounded-full bg-white/10 transition peer-checked:bg-brand-500" />
      <span className="absolute left-0.5 h-5 w-5 rounded-full bg-white transition peer-checked:translate-x-5" />
    </label>
  );
}
