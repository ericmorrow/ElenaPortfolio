import type { MetadataRoute } from "next";
import { WEBSITE_URL } from "@/lib/constants";
import { ARTICLES } from "./data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about/", "/projects/", "/blog/"];

  return [
    ...routes.map((route) => ({
      url: `${WEBSITE_URL}${route}`,
      lastModified: new Date(),
    })),
    ...ARTICLES.filter((article) => article.local).map((article) => ({
      url: `${WEBSITE_URL}/blog/${article.slug}/`,
      lastModified: new Date(`${article.date}T12:00:00Z`),
    })),
  ];
}
