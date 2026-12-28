import Link from 'next/link';
import styles from './shell.module.css';

interface ShellProps {
  children: React.ReactNode;
  badge?: string;
}

const GITHUB_URL = 'https://github.com/adhikareeprayush/slide-forge';

export function Shell({ children, badge }: ShellProps) {
  return (
    <div className={styles.shell}>
      <div className={styles.beam} aria-hidden />
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          <span className={styles.mark} aria-hidden />
          SlideForge
        </Link>
        <nav className={styles.nav}>
          <Link href="/generate">Generate</Link>
          <Link href="/layouts">Layouts</Link>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
        <div className={styles.actions}>
          {badge && <span className={styles.badge}>{badge}</span>}
          <Link href="/generate" className={styles.navCta}>
            Create a deck
          </Link>
        </div>
      </header>

      {children}

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Link href="/" className={styles.logo}>
              <span className={styles.mark} aria-hidden />
              SlideForge
            </Link>
            <p>AI presentations, built in the open. NVIDIA NIM, typed layouts, no lock-in.</p>
          </div>
          <nav className={styles.footerLinks}>
            <Link href="/generate">Generate</Link>
            <Link href="/layouts">Layouts</Link>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              Source
            </a>
            <a href={`${GITHUB_URL}/labels/good%20first%20issue`} target="_blank" rel="noreferrer">
              Contribute
            </a>
          </nav>
        </div>
        <div className={styles.footerMeta}>
          <span>MIT licensed</span>
          <a href="https://github.com/adhikareeprayush" target="_blank" rel="noreferrer">
            Built by @adhikareeprayush
          </a>
        </div>
      </footer>
    </div>
  );
}
