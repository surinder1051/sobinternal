import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const breadcrumbList: any = [
  { text: "Home", href: "/" },
  { text: "Privacy Policy" },
];

const PrivacyPolicy: any = ({ Items, ItemsOrder, PrivacyLayout }: any) => {
  return (
    <>
      <SiteContainer>
        <Box as="div" className="siteBreadcrumb">
          <AEMBreadcrumb breadcrumb={breadcrumbList} data={PrivacyLayout} />
        </Box>
      </SiteContainer>

      <SiteContainer className="pb-6 md:pb-12 pt-4 lg:pt-6">
        <Box className="w-full">
          {Array?.isArray(ItemsOrder) &&
            ItemsOrder?.map(
              (item) =>
                Items[item]?.text && (
                  <Box
                    as="div"
                    id={Items[item]?.id}
                    key={`${item}-RR`}
                    className="2lg:scroll-mt-40 md:scroll-mt-50 scroll-mt-60 pb-6 md:pb-8 last:pb-0 [&>p]:text-body [&>p]:font-normal [&>p]:mb-4 [&>h2]:text-2xl [&>h2]:mb-4 [&>h2]:font-extrabold [&>h3]:text-xl [&>h2]:font-sans [&>h3]:font-sans [&>h3]:font-extrabold [&>h3]:mb-4 [&>h1]:text-3xl [&>h1]:font-sans [&>h1]:font-extrabold [&>h1]:mb-6 md:[&>h1]:mb-8 [&>ul>li>a]:text-brandSecondary  [&>h4]:font-extrabold [&>h4]:mb-4 [&>h4]:text-xl [&>ul>li>a]:underline [&>p>a]:text-brandSecondary [&>p>a]:underline  [&>p>a:hover]:no-underline   [&>ul>li>a:hover]:no-underline [&>ul>li]:text-body [&>ul>li>a]:text-base [&>ul]:list-disc [&>ul]:list-outinside [&>ul]:ml-5 [&>ul]:mb-4 [&>p:last-child]:mb-0"
                  >
                    {RenderHTML(Items[item]?.text)}
                  </Box>
                )
            )}
        </Box>
      </SiteContainer>
    </>
  );
};
export default PrivacyPolicy;
