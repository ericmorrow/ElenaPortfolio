import type { MetadataRoute } from "next";
import { ARTICLES } from "./data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about/", "/projects/", "/blog/"];

  return [
    ...routes.map((route) => ({
      url: `https://www.ericmorrow.com${route}`,
      lastModified: new Date(),
    })),
    ...ARTICLES.filter((article) => article.local).map((article) => ({
      url: `https://www.ericmorrow.com/blog/${article.slug}/`,
      lastModified: new Date(`${article.date}T12:00:00Z`),
    })),
  ];
}
