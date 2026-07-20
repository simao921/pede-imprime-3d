import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/ui/AuthShell';
import { RecoverForm } from '@/components/sections/RecoverForm';

export const metadata: Metadata = {
  title: 'Recuperar palavra-passe',
  description: 'Recupere o acesso à sua conta Pede Imprime 3D.',
};

export default function RecuperarPage() {
  return (
    <AuthShell
      title={<>Recuperar <span className="text-gradient-brand">palavra-passe.</span></>}
      subtitle="Insira o email da sua conta Pede Imprime 3D — enviamos-lhe um link seguro para redefinir a palavra-passe."
      image="https://images.unsplash.com/photo-1607988795691-3d0147b43231?auto=format&fit=crop&w=1600&q=80"
      footer={
        <>
          Lembrou-se?{' '}
          <Link href="/login" className="font-medium text-brand-300 hover:text-brand-200">
            Voltar ao login
          </Link>
        </>
      }
    >
      <RecoverForm />
    </AuthShell>
  );
}
