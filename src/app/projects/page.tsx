import type { Metadata } from "next";
import { LabHeader } from "@/components/SiteHero";
import { ProjectCard, projectAnchor } from "@/components/ProjectCard";
import { SiteFooter } from "@/components/SiteFooter";
import { projects } from "@/lib/projects";
import styles from "@/components/Lab.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Pablo De La Cruz’s AI, data, workflow, and media projects, with source links and dated build notes.",
};

export default function ProjectsPage() {
  return (
    <main className={styles.lab} id="main-content">
      <LabHeader />
      <div className={styles.inset}>
        <header className={styles.index}>
          <p className={styles.eyebrow}>Clanker / Project index</p>
          <h1>Projects</h1>
          <p className={styles.intro}>Jump to a project, then open its source, demo or build log. Status labels reflect the last documented checks.</p>
        </header>
        <nav aria-label="Jump to a project" className={styles.jump}>
          {projects.map((project, index) => (
            <a key={project.title} href={`#${projectAnchor(project)}`}>
              <span>{String(index + 1).padStart(2, "0")}</span> {project.title}
            </a>
          ))}
        </nav>
        <section className={styles.catalog} aria-labelledby="directory">
          <h2 className="sr-only" id="directory">Project details</h2>
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
