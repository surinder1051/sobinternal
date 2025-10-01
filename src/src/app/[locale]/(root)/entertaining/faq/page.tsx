import React from "react";
import Faq from "@/templates/faq";

import type { Metadata } from "next";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.FAQ);
  return {
    title:
      data?.brandSlug ??
      `Entertaining FAQ | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
    description:
      data?.description ??
      `Find answers to common questions about | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/entertaining/faq`,
    },
  };
}

const FAQPAGE = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.FAQ);
  return <Faq data={data}/>;
};

export default FAQPAGE;
