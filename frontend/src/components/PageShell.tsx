import { useEffect } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { assetUrl } from '../api/client';
import { NavBar } from './NavBar';
import styles from './PageShell.module.css';

interface PageShellProps {
  title: string;
  background?: string;
  banner?: string;
  children: ReactNode;
}

export function PageShell({ title, background, banner, children }: PageShellProps) {
  useEffect(() => {
    document.title = title;
  }, [title]);

  const style: CSSProperties | undefined = background
    ? { backgroundImage: `url("${assetUrl(background)}")` }
    : undefined;

  return (
    <div className={styles.page} style={style}>
      <NavBar />
      <main className={styles.content}>{children}</main>
      {banner && <img src={assetUrl(banner)} alt="" className={styles.banner} />}
    </div>
  );
}