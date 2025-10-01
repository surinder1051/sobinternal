// app/sitemap.ts
import CachedProductsSitemap from "@/lib/productSitemap";
import type { MetadataRoute } from "next";

export const revalidate = 3600;

const PRODUCTS_PER_SITEMAP = 45000;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";

  if (baseUrl?.includes("localhost")) {
    return [];
  }

  const sitemaps = [
    {
      url: `${baseUrl}/sitemap/static/sitemap.xml`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/sitemap/stores/sitemap.xml`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/sitemap/recipes/sitemap.xml`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/sitemap/articles/sitemap.xml`,
      lastModified: new Date(),
    },
  ];

  const { total: totalProducts } = await CachedProductsSitemap();
  const numberOfSitemaps = Math.ceil(totalProducts / PRODUCTS_PER_SITEMAP);
  for (let i = 0; i < numberOfSitemaps; i++) {
    sitemaps.push({
      url: `${baseUrl}/sitemap/products/sitemap/${i}.xml`,
      lastModified: new Date(),
    });
  }

  return sitemaps;
}
