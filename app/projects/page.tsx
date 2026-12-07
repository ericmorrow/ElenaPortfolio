import type { Metadata } from "next";
import { PROJECTS } from "../data";

export const metadata: Metadata = {
  title: "Selected projects",
  description: "Selected product design and strategy projects by Eric Morrow.",
};

export default function ProjectsPage() {
  return (
    <main className="space-y-12">
      <section>
        <p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">Selected work</p>
        <h1 className="text-xl font-medium">Projects</h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          A selection of product design, research, and innovation work across enterprise software,
          healthcare, and nonprofit teams.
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
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
