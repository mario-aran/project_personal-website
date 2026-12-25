import { Separator } from '@/components/ui/separator';
import type { PropsWithChildren } from 'react';

export const Section = ({
  id,
  title,
  children,
}: PropsWithChildren<{ id: string; title: string }>) => (
  <section id={id} className="scroll-mt-20 pb-16 sm:pb-20">
    <Separator />
    <div className="pt-16 sm:pt-20">
      <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {children}
    </div>
  </section>
);
