'use client';

import { usePathname, useRouter } from 'next/navigation';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';
import { MobileTabBar, Sidebar } from '../../components/app/tab-bar';
import { isSheet } from '../../components/app/navigation';
import { TabContent } from '../../components/app/tab-content';
import { Button, Notice } from '../../components/ui';
import { api } from '../../lib/api';
import { SEEN_KEY } from '../../lib/theme';
import type { Me } from '../../lib/types';
import { useResource } from '../../lib/use-resource';
import styles from './app-shell.module.css';
import { PlanUsage } from './plan-usage';

const MeContext = createContext<Me | null>(null);

/** Quem está logado. Só existe dentro da área logada, depois da conferência da sessão. */
export function useMe(): Me {
  const me = use(MeContext);
  if (!me) throw new Error('useMe fora da área logada.');
  return me;
}

const SignOutContext = createContext<{ signOut: () => void; leaving: boolean } | null>(null);

/** Sair da conta: na barra lateral (computador) e na aba Mais (celular). */
export function useSignOut() {
  const value = use(SignOutContext);
  if (!value) throw new Error('useSignOut fora da área logada.');
  return value;
}

/** Depois da primeira visita da sessão, anel e barras aparecem prontos (motion.css, data-seen). */
const FIRST_VISIT_MS = 1500;

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: me, error, reload } = useResource(() => api<Me>('/v1/me'));
  const [leaving, setLeaving] = useState(false);

  const unauthenticated = error?.status === 401;
  const missingConsents = (me?.consents.missingRequired.length ?? 0) > 0;

  useEffect(() => {
    const next = encodeURIComponent(pathname);
    if (unauthenticated) router.replace(`/entrar?next=${next}`);
    else if (missingConsents) router.replace(`/consentimentos?next=${next}`);
  }, [unauthenticated, missingConsents, pathname, router]);

  // Marca a primeira visita da sessão depois que as entradas animadas tiveram tempo de rodar.
  const ready = Boolean(me);
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => {
      document.documentElement.dataset.seen = '';
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        /* sem armazenamento: anima de novo na próxima visita */
      }
    }, FIRST_VISIT_MS);
    return () => window.clearTimeout(timer);
  }, [ready]);

  async function signOut() {
    setLeaving(true);
    try {
      await api('/v1/auth/sign-out', { method: 'POST', body: {} });
    } finally {
      router.replace('/');
    }
  }

  if (error && !unauthenticated) {
    return (
      <main className={styles.blocked}>
        <Notice tone="danger">{error.message}</Notice>
        <Button variant="secondary" onClick={() => void reload()}>
          Tentar de novo
        </Button>
      </main>
    );
  }
  // Nada da área logada aparece antes de confirmar a sessão e os consentimentos.
  if (!me || missingConsents) return <div className={styles.blocked} aria-busy="true" />;

  const sheet = isSheet(pathname);
  return (
    <MeContext value={me}>
      <SignOutContext value={{ signOut: () => void signOut(), leaving }}>
        <div className={styles.shell}>
          {/* Película na cor do fundo sob a barra de status do iPhone. */}
          <div aria-hidden className={styles.statusBar} />
          <Sidebar
            footer={
              <>
                <PlanUsage />
                <div className={styles.account}>
                  <span className={styles.accountName}>{me.user.name ?? me.user.email}</span>
                  <Button variant="plain" disabled={leaving} onClick={() => void signOut()}>
                    Sair
                  </Button>
                </div>
              </>
            }
          />
          <main
            id="conteudo"
            className={sheet ? `${styles.content} ${styles.sheet}` : styles.content}
          >
            <TabContent>{children}</TabContent>
          </main>
          {sheet ? null : <MobileTabBar />}
        </div>
      </SignOutContext>
    </MeContext>
  );
}
