import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import styles from "./Lab.module.css";

export function LabHeader() {
  return (
    <header className={styles.mast}>
      <Link href="/" className={styles.brand}>
        <Image src="/avatar-clanker.svg" alt="" width={43} height={43} />
        Clanker
      </Link>
      <Nav />
    </header>
  );
}

export function SiteHero({ title, updated }: { title: string; updated: string }) {
  return (
    <header className={styles.hero}>
      <div className={styles.scene} aria-hidden="true">
        <Image src="/relay-valley.svg" width={830} height={560} alt="" priority />
      </div>
      <div className={styles.caption}>
        <p className={styles.eyebrow}>Pablo De La Cruz / AI engineering lab</p>
        <h1>{title}</h1>
        <p className={styles.intro}>
          Inside FFXI Agent Lab, one character navigates an isolated world.
          Follow a run or inspect the code that limits what the agent can do.
        </p>
        <div className={styles.actions}>
          <a href="#live-stream">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1 15 8 3 15Z" fill="currentColor" /></svg>
            Watch a run
          </a>
          <Link href="/projects">Explore all projects <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <a className={styles.notes} href="#current-heading">Lab notes / {updated}</a>
    </header>
  );
}
