import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "../data";

export const metadata: Metadata = {
  title: "Writing",
  description: "Articles on design thinking, facilitation, self-governance, and experimentation.",
};

export default function WritingPage() {
  const articles = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-12">
      <section>
        <p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">Ideas from the work</p>
        <h1 className="text-xl font-medium">Writing</h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Notes and stories on design thinking, facilitation, strategy, and testing ideas with
          people.
        </p>
      </section>
      <section className="space-y-1" aria-label="Articles">
        {articles.map((article) => {
          const href = article.local ? `/blog/${article.slug}/` : article.sourceUrl;
          const external = !article.local;

          return (
            <Link
              className="block rounded-xl px-3 py-3 no-underline transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900/80"
              href={href}
              key={article.slug}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
            >
              <span className="block font-normal no-underline dark:text-zinc-100">{article.title}</span>
              <span className="mt-1 block text-sm no-underline text-zinc-500 dark:text-zinc-400">
                {article.description}
              </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
