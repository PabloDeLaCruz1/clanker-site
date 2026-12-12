import Link from "next/link";
import type { Project } from "@/lib/projects";
import styles from "./Lab.module.css";

export function projectAnchor(project: Project) {
  return project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const destination = project.external
    ? project.href.startsWith("https://github.com/") ? "View source" : "Open demo"
    : "Build log";
  const content = (
    <>
      <div className={styles.name}>
        <div className={styles.label}>
          <span>{String(index + 1).padStart(2, "0")}</span> {project.status}
        </div>
        <h3>{project.title}</h3>
        <ul aria-label={`${project.title} technologies`}>
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div className={styles.description}>
        <p>{project.description}</p>
        <p>{project.evidence}</p>
      </div>
      <span className={styles.destination}>
        {destination}
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d={project.external ? "M4 16 16 4M5 4h11v11" : "M2 10H18M11 3l7 7-7 7"} stroke="currentColor" strokeWidth="1.8"/>
        </svg>
      </span>
    </>
  );
  const props = { id: projectAnchor(project), className: styles.entry };

  return project.external ? (
    <a {...props} href={project.href} rel="noopener noreferrer" target="_blank">
      {content}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link {...props} href={project.href}>{content}</Link>
  );
}
