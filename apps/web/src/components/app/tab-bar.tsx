'use client';

import {
  Briefcase,
  ClipboardText,
  DotsThreeCircle,
  FileMagnifyingGlass,
  FilePlus,
  House,
  LinkedinLogo,
  UserCircle,
} from '@phosphor-icons/react/dist/ssr';
import type { Icon } from '@phosphor-icons/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type CSSProperties, type ReactNode } from 'react';
import {
  isPrimaryAction,
  MOBILE_TABS,
  mobileTabIndex,
  PRIMARY_ACTION,
  SIDEBAR_TABS,
  sidebarTabIndex,
  slotOf,
} from './navigation';
import styles from './tab-bar.module.css';

const MOBILE_ICONS: Record<(typeof MOBILE_TABS)[number]['href'], Icon> = {
  '/inicio': House,
  '/vagas': Briefcase,
  '/candidaturas': ClipboardText,
  '/mais': DotsThreeCircle,
};

const SIDEBAR_ICONS: Record<(typeof SIDEBAR_TABS)[number]['href'], Icon> = {
  '/inicio': House,
  '/vagas': Briefcase,
  '/candidaturas': ClipboardText,
  '/analise-linkedin': LinkedinLogo,
  '/curriculo': FilePlus,
};

/**
 * O toque move a cápsula na hora, sem esperar a tela nova; quando a rota muda, o caminho volta a
 * mandar. `squish` só depois do primeiro toque, para a esticada não rodar ao abrir a página.
 */
function useTappedIndex(routeIndex: number, pathname: string) {
  const [tapped, setTapped] = useState<{ index: number; from: string } | null>(null);
  const index = tapped && tapped.from === pathname ? tapped.index : routeIndex;
  return {
    index,
    squish: tapped !== null,
    tap: (i: number) => setTapped({ index: i, from: pathname }),
  };
}

function Capsule({
  index,
  squish,
  style,
}: {
  index: number;
  squish: boolean;
  style: CSSProperties;
}) {
  if (index < 0) return null;
  return (
    <span aria-hidden className={styles.capsule} style={style}>
      {/* A chave reinicia a esticada a cada troca; o deslize é a transição do pai. */}
      <span key={index} className={`${styles.capsuleBody} ${squish ? styles.squish : ''}`} />
    </span>
  );
}

/** Barra de abas flutuante, de vidro, no celular (até 1023 px). */
export function MobileTabBar() {
  const pathname = usePathname();
  const routeIndex = mobileTabIndex(pathname);
  const { index, squish, tap } = useTappedIndex(routeIndex, pathname);
  const actionActive = isPrimaryAction(pathname);

  const tab = (i: number) => {
    const item = MOBILE_TABS[i];
    if (!item) return null;
    const TabIcon = MOBILE_ICONS[item.href];
    const active = i === index;
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={i === routeIndex ? 'page' : undefined}
        onClick={() => tap(i)}
        className={`pressable ${styles.tab}`}
        data-active={active}
      >
        <TabIcon size={24} weight={active ? 'fill' : 'regular'} aria-hidden />
        <span className={styles.tabLabel}>{item.label}</span>
      </Link>
    );
  };

  return (
    <nav aria-label="Principal" className={styles.mobile}>
      <div className={`glass ${styles.bar}`}>
        <Capsule
          index={index}
          squish={squish}
          style={{ '--tab-i': slotOf(index) } as CSSProperties}
        />
        {tab(0)}
        {tab(1)}
        {/* A ação principal: um círculo azul no meio da barra, ao alcance do polegar. */}
        <Link
          href={PRIMARY_ACTION.href}
          aria-current={actionActive ? 'page' : undefined}
          onClick={() => tap(-1)}
          className={`pressable ${styles.action}`}
        >
          <span aria-hidden className={styles.actionCircle}>
            <FileMagnifyingGlass size={26} weight="fill" />
          </span>
          <span className={styles.tabLabel}>Analisar</span>
          <span className="visually-hidden"> currículo</span>
        </Link>
        {tab(2)}
        {tab(3)}
      </div>
    </nav>
  );
}

/** Barra lateral no computador (1024 px ou mais): a ação principal no topo e as abas em linhas. */
export function Sidebar({ footer }: { footer: ReactNode }) {
  const pathname = usePathname();
  const routeIndex = sidebarTabIndex(pathname);
  const { index, squish, tap } = useTappedIndex(routeIndex, pathname);
  const profileActive = pathname === '/perfil' || pathname.startsWith('/perfil/');

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.mark} aria-hidden>
          L
        </span>
        LinkedIner
      </div>
      <Link
        href={PRIMARY_ACTION.href}
        aria-current={isPrimaryAction(pathname) ? 'page' : undefined}
        onClick={() => tap(-1)}
        className={`pressable ${styles.sideAction}`}
      >
        <FileMagnifyingGlass size={20} weight="fill" aria-hidden />
        {PRIMARY_ACTION.label}
      </Link>
      <nav aria-label="Principal" className={styles.sideNav}>
        <Capsule index={index} squish={squish} style={{ '--tab-raw': index } as CSSProperties} />
        {SIDEBAR_TABS.map((item, i) => {
          const TabIcon = SIDEBAR_ICONS[item.href];
          const active = i === index;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={i === routeIndex ? 'page' : undefined}
              onClick={() => tap(i)}
              className={`pressable ${styles.row}`}
              data-active={active}
            >
              <TabIcon size={22} weight={active ? 'fill' : 'regular'} aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <nav aria-label="Sua conta" className={styles.sideAccount}>
        <Link
          href="/perfil"
          aria-current={profileActive ? 'page' : undefined}
          className={`pressable ${styles.row} ${profileActive ? styles.rowSelected : ''}`}
          data-active={profileActive}
        >
          <UserCircle size={22} weight={profileActive ? 'fill' : 'regular'} aria-hidden />
          Perfil
        </Link>
      </nav>
      {footer}
    </aside>
  );
}
