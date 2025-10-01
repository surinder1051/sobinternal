import CachedProductsSitemap from "@/lib/productSitemap";
import type { MetadataRoute } from "next";

export const revalidate = 3600;

const PRODUCTS_PER_SITEMAP = 45000;

export async function generateSitemaps() {
  const { total: totalProducts } = await CachedProductsSitemap();
  const numberOfSitemaps = Math.ceil(totalProducts / PRODUCTS_PER_SITEMAP);
  const sitemaps = [];
  for (let i = 0; i < numberOfSitemaps; i++) {
    sitemaps.push({ id: i }); // start from 0
  }
  return sitemaps;
}

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";

  if (baseUrl.includes("localhost")) {
    console.warn("Sitemap generation skipped for localhost environment.");
    return [];
  }

  const { total: totalProducts, slugs } = await CachedProductsSitemap();

  const start = id * PRODUCTS_PER_SITEMAP;
  const end = start + PRODUCTS_PER_SITEMAP;
  const slicedSlugs = slugs.slice(start, end);

  function encodeSlugPreservingSlash(slug: string): string {
    return slug
      .split('/')
      .map(segment => encodeURIComponent(segment))
      .join('/');
  }

  const sitemapUrls: MetadataRoute.Sitemap = slicedSlugs.map((slug) => {
    let encodedSlug =  encodeSlugPreservingSlash(slug);
    // Then, apply your specific replacement for periods
    const encodedPageSlug = encodedSlug.replace(/\./g, "%252E");
    return {
      url: `${baseUrl}/products/${encodedPageSlug}`,
      lastModified: new Date().toISOString(),
    };
  });

  return sitemapUrls;
}
