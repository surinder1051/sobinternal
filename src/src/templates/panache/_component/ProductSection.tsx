import Brand from "@/app/[locale]/(root)/products/brand/[brand]/brand";
import { SiteContainer } from "@/components/Container";
import { algoliaConfig } from "@/services/algolia/config";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";

export default function ProductSection({ props }: any) {
  return (
    <AlgoliaSearchProvider indexName={algoliaConfig.indexNames.products}>
      <SiteContainer className="w-full">
        {props?.heading && (
          <Box as="div" className="mb-[24px]">
            <Text
              as="h2"
              className="!text-brandBlack font-extrabold !font-sans md:text-3xl text-2xl"
            >
              {props?.heading}
            </Text>
          </Box>
        )}
      </SiteContainer>
      <Brand brand={"panache"} />
    </AlgoliaSearchProvider>
  );
}
