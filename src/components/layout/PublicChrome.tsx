'use client';

import { usePathname } from 'next/navigation';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ScrollProgress } from '@/components/motion/ScrollProgress';

export function PublicHeader() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
    </>
  );
}

export function PublicFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return <SiteFooter />;
}
