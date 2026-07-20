import type { Metadata } from 'next';
import { AreaClienteShell } from '@/components/sections/AreaClienteShell';

export const metadata: Metadata = {
  title: 'Área Cliente',
  description: 'Gestão de conta, encomendas, moradas e pagamentos na Pede Imprime 3D.',
};

export default function AreaClienteLayout({ children }: { children: React.ReactNode }) {
  return <AreaClienteShell>{children}</AreaClienteShell>;
}
