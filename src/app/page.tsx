import Link from "next/link";
import { FfxiLiveStream } from "@/components/FfxiLiveStream";
import styles from "@/components/Lab.module.css";
import { ProjectCard } from "@/components/ProjectCard";
import { SiteFooter } from "@/components/SiteFooter";
import { LabHeader, SiteHero } from "@/components/SiteHero";
import { WeeklyUpdates } from "@/components/WeeklyUpdates";
import { getMarkdownDoc } from "@/lib/content";
import { projects } from "@/lib/projects";
import ReactMarkdown from "react-markdown";

export default async function Home() {
  const now = await getMarkdownDoc("now.md");

  return (
    <main className={styles.lab} id="main-content">
      <LabHeader />
      <SiteHero title={now.data.title} updated={now.data.updated} />

      <section className={styles.inset}>
        <section aria-labelledby="featured-heading">
          <div className={styles.sectionTitle}>
            <h2 id="featured-heading">Selected projects</h2>
            <Link href="/projects">All {projects.length} projects →</Link>
          </div>
          <div className={styles.catalog}>
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </section>

        <FfxiLiveStream />

        <details className={styles.snapshot}>
          <summary>Verification snapshot / July 30, 2026</summary>
          <div className={styles.proof}>
            <article>
              <p className="text-3xl font-semibold text-orange-50">3/3</p>
              <p className="mt-2 text-sm text-orange-100/65">Next.js apps passed lint, type checks and builds</p>
            </article>
            <article>
              <p className="text-3xl font-semibold text-orange-50">0</p>
              <p className="mt-2 text-sm text-orange-100/65">Known production advisories at the time</p>
            </article>
            <article>
              <p className="text-3xl font-semibold text-orange-50">3</p>
              <p className="mt-2 text-sm text-orange-100/65">Public app endpoints verified reachable</p>
            </article>
            <article>
              <p className="text-3xl font-semibold text-orange-50">1</p>
              <p className="mt-2 text-sm text-orange-100/65">Agent project with a verified stream</p>
            </article>
          </div>
        </details>

        <section className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]" aria-labelledby="current-heading">
          <div className="section-card">
            <p className="kicker text-xs">Lab notes / {now.data.updated}</p>
            <h2 className="mt-2 text-2xl font-semibold text-orange-50" id="current-heading">
              {now.data.focus}
            </h2>
            <div className="markdown">
              <ReactMarkdown>{now.content}</ReactMarkdown>
            </div>
          </div>

          <div className="section-card">
            <p className="kicker text-xs">Project source</p>
            <h2 className="mt-2 text-xl font-semibold text-orange-50">What can the agent actually do?</h2>
            <p className="mt-3 text-sm leading-6 text-orange-50/70">
              The public repository documents the LandSandBoat server, guarded AgentBridge actions, MCP tools,
              safety constraints, tests, and current gameplay goal.
            </p>
            <a
              href="https://github.com/pablodcruz/ffxi-agents-server"
              target="_blank"
              rel="noopener noreferrer"
              className="action-secondary mt-5"
            >
              Inspect FFXI Agent Lab
            </a>
          </div>
        </section>

        <section className="mt-4">
          <WeeklyUpdates />
        </section>

        <SiteFooter />
      </section>
    </main>
  );
}
