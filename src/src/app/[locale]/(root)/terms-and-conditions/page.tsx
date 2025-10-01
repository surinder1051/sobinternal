"use server";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";
import { DestructureAEMLayout, RenderHTML } from "@/helpers/ServerFuncytions";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.TERMS_AND_CONDITIONS);
  return {
    title: data?.brandSlug ?? "Terms And Conditions",
    description: data?.description ?? "Description",
    alternates: {
      canonical: `${webBaseUrl}/terms-and-conditions`,
    },
  };
}
const breadcrumbList: any = [
  { text: "Home", href: "/" },
  { text: "Terms & Conditions" },
];

const TermsConditions = async () => {
  const res = await fetchAemContent(AEM_LAYOUT_PATH.TERMS_AND_CONDITIONS);
  const { Items } = DestructureAEMLayout(res);

  return (
    <>
      <SiteContainer>
        <Box as="div" className="siteBreadcrumb">
          <AEMBreadcrumb data={res} breadcrumb={breadcrumbList} />
        </Box>
      </SiteContainer>

      <SiteContainer className="pb-6 md:pb-12 pt-4 lg:pt-6">
        <Box
          as="div"
          className="[&>p]:text-body  [&>p]:font-normal [&>p>a]:break-all sm:[&>p>a]:break-normal  [&>p]:mb-6 [&>h3]:text-xl [&>h3]:mb-4  [&>h3]:font-extrabold [&>h2]:text-2xl [&>h2]:font-sans [&>h2]:font-extrabold [&>h2]:mb-4 [&>h1]:text-3xl [&>h1]:font-sans [&>h1]:font-extrabold [&>h1]:mb-6 md:[&>h1]:mb-8 [&>ul>li>a]:text-text-brandSecondary  [&>h4]:font-extrabold [&>h4]:mb-4 [&>h4]:text-xl [&>ul>li>a]:underline [&>ul>li>a]:break-words [&>p>a]:text-brandSecondary [&>p>a]:underline  [&>p>a:hover]:no-underline   [&>ul>li>a:hover]:no-underline  [&>ul>li>a]:text-body [&>ul]:list-disc [&>ul]:list-outinside [&>ul]:ml-5 [&>ul]:mb-4 [&>ol]:list-[lower-alpha] [&>ol]:list-outinside [&>ol]:ml-5 [&>ol]:mb-4 [&>ol>li]:text-body [&>p:last-child]:mb-0 [&>ul>li]:text-body md:[&>h2]:mt-8  [&>h2]:mt-6"
        >{RenderHTML(Items?.text?.text)}</Box>
      </SiteContainer>
    </>
  );
};
export default TermsConditions;
