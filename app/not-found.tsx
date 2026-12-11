import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: '404｜ページが見つかりません | HakaseKen',
};

export default function NotFound() {
  return (
    <main className="bg-background text-foreground grid min-h-svh place-items-center px-6 pt-12 pb-[max(3rem,12svh)] text-center">
      <div>
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-[0.035em] font-mono text-[clamp(5rem,21vw,12rem)] leading-none font-medium"
        >
          <span>4</span>
          <span className={styles.halo} />
          <span>4</span>
        </div>
        <h1 className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
          <span className="sr-only">404　</span>ページが見つかりません
        </h1>
        <Link
          href="/"
          className="group border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground focus-visible:outline-foreground mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border px-5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:transition-colors"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-[3px] motion-safe:group-focus-visible:-translate-x-[3px]"
          />
          トップへ戻る
        </Link>
      </div>
    </main>
  );
}
