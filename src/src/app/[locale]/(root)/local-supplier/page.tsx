import LocalSupplier from "@/templates/localSupplier";
import React from "react";
import type { Metadata } from "next";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.LOCAL_SUPPLIER);
  return {
    title: data?.brandSlug ?? "Local Supplier",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/local-supplier`,
    },
  };
}

export default function page() {
  return <LocalSupplier />;
}
