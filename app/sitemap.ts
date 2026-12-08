import type { MetadataRoute } from "next";
import { WEBSITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about/", "/projects/"];

  return [
    ...routes.map((route) => ({
      url: `${WEBSITE_URL}${route}`,
      lastModified: new Date(),
    })),
  ];
}
