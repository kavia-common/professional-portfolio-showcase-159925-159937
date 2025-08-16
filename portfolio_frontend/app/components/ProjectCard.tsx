import type { Project } from "~/utils/site";
import { SkillTag } from "./SkillTag";

// PUBLIC_INTERFACE
/**
 * ProjectCard displays a single project entry with title, description, tech tags, and links.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md focus-within:shadow-md">
      <div className="flex-1 px-5 py-5">
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-primary">{project.title}</h3>
          <p className="mt-2 text-sm text-gray-600">{project.description}</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <SkillTag key={t} label={t} />
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3 border-t border-gray-100 px-5 py-3">
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-accent hover:underline focus:underline"
            aria-label={`Open live demo for ${project.title}`}
          >
            Live Demo
          </a>
        ) : null}
        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-gray-600 hover:text-primary hover:underline focus:underline"
            aria-label={`Open repository for ${project.title}`}
          >
            Source
          </a>
        ) : null}
      </div>
      <span
        className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden
      />
    </article>
  );
}
