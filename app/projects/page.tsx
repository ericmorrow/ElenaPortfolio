import type { Metadata } from "next";
import { PROJECTS } from "../data";

export const metadata: Metadata = {
  title: "Selected projects",
  description: "Selected user research projects by Elena Woiciechowska.",
};

export default function ProjectsPage() {
  return (
    <main className="space-y-12">
      <section>
        <p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">Selected work</p>
        <h1 className="text-xl font-medium">Projects</h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          A selection of user research and customer experience work in B2B software.
        </p>
      </section>
      <section className="space-y-3" aria-label="Project details">
        {PROJECTS.map((project) => (
          <article
            className="rounded-2xl bg-zinc-300/30 p-px dark:bg-zinc-600/30"
            id={project.id}
            key={project.id}
          >
            <div className="rounded-[15px] bg-white p-4 dark:bg-zinc-950">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{project.company}</p>
              <h2 className="mt-1 font-medium">{project.name}</h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                <strong>Methods:</strong> {project.skills}.
              </p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                <strong>Outcome:</strong> {project.outcome}
              </p>
              <a className="mt-2 inline-block text-sm underline" href={project.sourceUrl} target="_blank" rel="noreferrer">
                Read the case study
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
