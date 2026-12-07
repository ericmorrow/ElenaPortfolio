import type { Metadata } from "next";
import { BASE_PATH } from "@/lib/constants";
import { EDUCATION, PUBLICATION, WORK_EXPERIENCE } from "../data";

export const metadata: Metadata = {
  title: "About",
  description: "About Eric Morrow, product designer and strategist.",
};

export default function AboutPage() {
  return (
    <main className="space-y-12">
      <section>
        <p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">About</p>
        <img
          className="mb-5 h-16 w-16 rounded-full object-cover"
          src={`${BASE_PATH}/eric-morrow.jpeg`}
          alt="Eric Morrow"
        />
        <h1 className="text-xl font-medium">People first. Better work follows.</h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          I’m a product designer and strategist. My expertise in product design, research, and
          strategy helps me deliver innovative solutions that weave together business goals, user
          needs, and technical feasibility.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-medium">Work experience</h2>
        <div className="flex flex-col space-y-2">
          {WORK_EXPERIENCE.map((role) => (
            <div
              className="rounded-2xl bg-zinc-300/30 p-px dark:bg-zinc-600/30"
              key={role.id}
            >
              <div className="flex justify-between gap-4 rounded-[15px] bg-white p-4 dark:bg-zinc-950">
                <div>
                  <h3 className="font-normal dark:text-zinc-100">{role.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400">{role.company}</p>
                </div>
                <p className="whitespace-nowrap text-sm text-zinc-600 dark:text-zinc-400">
                  {role.start} - {role.end}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-medium">Education</h2>
        <div className="space-y-2">
          {EDUCATION.map((item) => (
            <div
              className="rounded-2xl bg-zinc-300/30 p-px dark:bg-zinc-600/30"
              key={item.institution}
            >
              <div className="rounded-[15px] bg-white p-4 dark:bg-zinc-950">
                <h3 className="font-normal dark:text-zinc-100">{item.degree}</h3>
                <p className="text-zinc-500 dark:text-zinc-400">{item.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-medium">Publication</h2>
        <a
          className="underline"
          href={PUBLICATION.link}
          target="_blank"
          rel="noreferrer"
        >
          <em>{PUBLICATION.title}</em>
        </a>
      </section>
    </main>
  );
}
