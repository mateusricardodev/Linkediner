'use client';

import { usePathname } from 'next/navigation';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { isSheet } from './navigation';

/**
 * A cada troca de aba, o conteúdo novo entra num fundido curto (`.tab-enter`), sem deslizar, como no
 * iOS. Não remonta nada. As folhas têm entrada própria (`.page-enter`, no SheetShell).
 */
export function TabContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Antes da pintura, para a tela nova não aparecer inteira por um quadro e só depois sumir e voltar.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    if (!el || isSheet(pathname)) return;
    el.classList.remove('tab-enter');
    void el.offsetWidth; // reinicia a animação mesmo em trocas seguidas
    el.classList.add('tab-enter');
  }, [pathname]);

  return <div ref={ref}>{children}</div>;
}
