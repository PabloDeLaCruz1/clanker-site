import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { Nav } from "@/components/Nav";
import { SiteFooter } from "@/components/SiteFooter";
import { getMarkdownDoc } from "@/lib/content";
import { Depot } from "./Depot";
import { stages } from "./parcel";
import styles from "./approach.module.css";

export const metadata: Metadata = {
  title: "Approach",
  description: "Follow a late parcel through five steps of an AI workflow, from the first customer message to a shift handoff.",
};

const symbols = {
  Capture: "M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M7 8v8m3-8v8m4-8v8m3-8v8",
  Decide: "M12 21v-7m0 0L5 7m7 7 7-7M4 11V6h5m6 0h5v5",
  Execute: "M5 16 17 4l3 3L8 19l-4 1zM14 7l3 3M13 20h7",
  Monitor: "M2 12h5l3-8 4 16 3-8h5",
  Report: "M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h6",
};

function ParcelExercise() {
  return (
    <section className={styles.exercise} aria-label="Late parcel exercise">
      <fieldset className={styles.stages}>
        <legend className="sr-only">Workflow step</legend>
        {stages.map(({ title }, index) => (
          <label key={title}>
            <input
              type="radio" name="parcel-step" value={title} className="sr-only"
              aria-controls="case-result" defaultChecked={index === 0}
            />
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d={symbols[title]} />
            </svg>
            {title}
          </label>
        ))}
      </fieldset>

      <div className={styles.board}>
        <div className={styles.left}>
          <Depot />
          <fieldset className={styles.scans}>
            <legend className="sr-only">Carrier scan</legend>
            <span aria-hidden="true">Carrier scan</span>
            <div>
              <label>
                <input
                  type="radio" name="parcel-scan" value="missing" className="sr-only"
                  aria-controls="case-result" defaultChecked
                />
                Missing
              </label>
              <label>
                <input
                  type="radio" name="parcel-scan" value="depot" className="sr-only"
                  aria-controls="case-result"
                />
                At depot
              </label>
            </div>
          </fieldset>
        </div>

        <div className={styles.ticket}>
          <div className={styles.stub}>
            <span>Order #472</span>
            <span className={styles.barcode} aria-hidden="true" />
          </div>
          <div id="case-result" className={styles.result} aria-live="polite" aria-atomic="true">
            {stages.map((step, index) => (
              <div className={styles.step} key={step.title} data-step={step.title}>
                <p className={styles.stamp}>
                  0{index + 1} / {step.title}
                </p>
                {(["missing", "depot"] as const).map((scan) => (
                  <div key={scan} data-scan={scan}>
                    <h2><span className="sr-only">{step.question} </span>{step[scan].headline}</h2>
                    <p>{step[scan].detail}</p>
                    <div className={styles.output}>
                      <h3>{step.label}</h3>
                      <p>{step[scan].output}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className={styles.review}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="9" cy="7" r="4" />
              <path d="M2 21v-2a7 6 0 0 1 12-4M14 18l2.5 2.5L22 14" />
            </svg>
            A person reviews the reply. Nothing is sent.
          </p>
        </div>
      </div>
    </section>
  );
}

export default async function UseCasesPage() {
  const doc = await getMarkdownDoc("use-cases.md");

  return (
    <main className={styles.page} id="main-content">
      <header className={styles.mast}>
        <Link href="/" className={styles.brand}>
          <Image src="/avatar-clanker.svg" alt="" width={43} height={43} />
          Clanker
        </Link>
        <Nav />
      </header>
      <div className={styles.intro} id="example">
        <div>
          <p className={styles.kicker}>{doc.data.title ?? "Approach"} / Fictional case</p>
          <h1>Where’s my order?</h1>
        </div>
        <div className={styles.lead}>
          <p>Change the carrier scan and explore five steps to see how one fact changes an AI assistant’s reply.</p>
          <a href="#framework">Read the framework <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <ParcelExercise />
      <section id="framework" className={styles.guide} aria-labelledby="guide-title">
        <div>
          <p className={styles.kicker}>Field guide</p>
          <h2 id="guide-title">Five jobs in an AI workflow</h2>
          <a href="#example">Back to the example <span aria-hidden="true">↑</span></a>
        </div>
        <div className={styles.copy}>
          <ReactMarkdown components={{ h2: ({ children }) => <h3>{children}</h3> }}>
            {doc.content}
          </ReactMarkdown>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
