import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/ui/AuthShell';
import { AuthForm } from '@/components/sections/AuthForm';

export const metadata: Metadata = {
  title: 'Login — Área Cliente',
  description: 'Entre na sua área cliente Pede Imprime 3D.',
};

export default function LoginPage() {
  return (
    <AuthShell
      title={<>Bem-vindo <span className="text-gradient-brand">de volta.</span></>}
      subtitle="Aceda ao histórico de encomendas, ficheiros e produção em tempo real."
      footer={
        <>
          Ainda não tem conta?{' '}
          <Link href="/registar" className="font-medium text-brand-300 hover:text-brand-200">
            Registe-se em 30 segundos
          </Link>
        </>
      }
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}
