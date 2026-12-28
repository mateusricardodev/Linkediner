import Link from 'next/link';
import { SIGN_UP } from './content';
import shared from './shared.module.css';
import styles from './footer.module.css';

export function Footer() {
  return (
    <footer data-nav="dark" data-stage="dark" className={`${shared.stageDark} ${styles.footer}`}>
      <div className={`${shared.container} ${styles.inner}`}>
        <span>© {new Date().getFullYear()} LinkedIner</span>
        <nav className={styles.nav} aria-label="Rodapé">
          <Link href="/termos">Termos de Uso</Link>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/entrar">Entrar</Link>
          <Link href={SIGN_UP}>Criar conta</Link>
        </nav>
      </div>
    </footer>
  );
}
