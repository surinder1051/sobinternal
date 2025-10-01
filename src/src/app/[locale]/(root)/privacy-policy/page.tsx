import PrivacyPolicy from "@/templates/privacyPolicy";
import React from "react";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.PRIVACY_POLICY);
  return {
    title: data?.brandSlug ?? "Privacy policy",
    description:
      data?.description ||
      "Privacy Policy Sobeys Capital Incorporated and its direct and indirect subsidiaries (wholly or partially owned), parents, and affiliates, including each of their owned, operated or affiliated banners, brands or divisions (collectively, “Sobeys”, “we”, “us” and “our”) respect the privacy of each customer and prospective customer (“Customer” or “you”).",
    alternates: {
      canonical: `${webBaseUrl}/privacy-policy`,
    },
  };
}

const PrivacyPolicyPage = async () => {
  const PrivacyLayout = await fetchAemContent(AEM_LAYOUT_PATH.PRIVACY_POLICY);
  const { Items, ItemsOrder } = DestructureAEMLayout(PrivacyLayout);
  return (
    <PrivacyPolicy
      Items={Items}
      ItemsOrder={ItemsOrder}
      PrivacyLayout={PrivacyLayout}
    />
  );
};

export default PrivacyPolicyPage;
