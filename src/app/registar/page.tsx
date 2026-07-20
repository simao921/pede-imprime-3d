import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/ui/AuthShell';
import { AuthForm } from '@/components/sections/AuthForm';

export const metadata: Metadata = {
  title: 'Registar — Nova conta',
  description: 'Crie a sua conta Pede Imprime 3D em segundos.',
};

export default function RegistarPage() {
  return (
    <AuthShell
      title={<>Crie a sua conta <span className="text-gradient-brand">premium.</span></>}
      subtitle="Encomendas mais rápidas, ficheiros guardados e descontos exclusivos."
      image="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1600&q=80"
      footer={
        <>
          Já tem conta?{' '}
          <Link href="/login" className="font-medium text-brand-300 hover:text-brand-200">
            Iniciar sessão
          </Link>
        </>
      }
    >
      <AuthForm mode="register" />
    </AuthShell>
  );
}
