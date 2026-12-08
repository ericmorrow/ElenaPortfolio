import type { Metadata } from "next";
import { EDUCATION, WORK_EXPERIENCE } from "../data";

export const metadata: Metadata = {
  title: "About",
  description: "About Elena Woiciechowska, senior user experience researcher.",
};

export default function AboutPage() {
  return (
    <main className="space-y-12">
      <section>
        <p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">About</p>
        <img
          className="mb-5 h-16 w-16 rounded-full object-cover"
          src="https://images.squarespace-cdn.com/content/v1/5a57c33ba9db091402b27966/1565917246304-JQGMYFSU5X419OZSIQK7/IMG_9818.JPG"
          alt="Elena Woiciechowska"
        />
        <h1 className="text-xl font-medium">People first. Better work follows.</h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          I’m a UX researcher with a background in analytical science. I partner with product,
          engineering, and other teams to understand complex workflows and translate research into
          actionable strategies. I share findings through stories, personas, journey maps, and
          facilitated workshops.
        </p>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          I’m passionate about research operations and making insights easier for teams to use.
          Outside of work, I enjoy hiking with my dog Noble, reading French books, playing piano,
          baking, coaching figure skating, and traveling.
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
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {role.description}
                  </p>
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
        <h2 className="mb-4 text-lg font-medium">Research methods</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          User interviews, usability testing, surveys, heuristic evaluation, tree testing, card
          sorting, diary studies, journey mapping, personas, and workshop facilitation.
        </p>
      </section>
    </main>
  );
}
