import RoastCalculator from "@/templates/roastCalculator/RoastCalculator";
import React from "react";
import { AEM_DATA_PATH, AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { Container } from "@dxp-feed/ui/Container";
import { Metadata } from "next";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { fetchAemContent } from "@/services/aem";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.ROAST_CALCULATOR);
  return {
    title: data.brandSlug ?? "Roast Calculator",
    description: data?.description ?? "description",
    alternates: {
      canonical: `${webBaseUrl}/roast-calculator`,
    },
  };
}
const breadcrumbList = [
  { text: "Home", href: "/" },
  { text: "Roast Calculator", href: null },
];
const RoastCalculatorPage = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.ROAST_CALCULATOR);
  const roastData = await fetchAemContent(AEM_DATA_PATH.ROAST_CALCULATOR);

  return (
    <>
      <Container className="px-6 2md:px-12 !max-w-[1536px]">
        <AEMBreadcrumb breadcrumb={breadcrumbList} data={data} />
      </Container>
      <RoastCalculator roastData={roastData} roastLayout={data} />
    </>
  );
};

export default RoastCalculatorPage;
