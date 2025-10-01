// app/sitemaps/static/sitemap.ts
import type { MetadataRoute } from "next";
import { getStaticRoutes, APP_DIR } from "@/lib/algoliaUtils";
import { exclusionList, staticPriorities } from "../helper";

// Revalidate every hour
export const revalidate = 3600;

/**
 * Generates the sitemap for static routes of the application.
 * These are routes defined by `page.js`, `page.tsx`, `page.jsx` files that are not dynamic.
 * @returns An array of sitemap entries for static pages.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";

  // Prevent sitemap generation for localhost environments
  if (baseUrl?.includes("localhost")) {
    return [];
  }

  // Get all static routes by scanning the app directory
  const staticRoutes = getStaticRoutes(APP_DIR);

  const staticPriorityMapper = staticPriorities.reduce((initial: any, doc, index) => {
    initial[doc?.url] = doc?.priority;
    return initial;
  }, {});

  // Map the static routes to sitemap entries
  return staticRoutes.map((route) => {
    return {
    url: `${baseUrl}${route}`, // Full URL for the static route
    lastModified: new Date(), // Set the last modified date to now
    changeFrequency: "weekly" as const, // Suggest weekly change frequency
    priority: staticPriorityMapper[`${baseUrl}${route}`] || 0.7, // Higher priority for the homepage
  }
  }).filter((ele) => !exclusionList.includes(ele.url));
}
