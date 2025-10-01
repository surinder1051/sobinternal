"use client";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import React, { useEffect } from "react";
import OurProducts from "./_component/CardGridList";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import {
  useAppDispatch,
  useAppSelector,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { getReadyForYouData } from "@/utils/redux/readyForYou/readyForYou/actions";
import { getReadyForYouLayout } from "@/utils/redux/readyForYou/readyForYouAem/aemContentSlice/actions";
import { AemHost } from "@/utils/constant";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import SterlingCards from "../sterlingSilver/_components/SterlingCards";
import FeaturedProductListing from "../summer/_component/FeaturedIdeas";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { fetchAlgoliaProduct } from "@/helpers/shoppingListHelper";
import SectionHeadingLink from "../slugSolution/_components/SectionHeadingLink";

const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Ready For you", href: null },
];
const ReadyForYou: any = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    void dispatch(getReadyForYouData());
    void dispatch(getReadyForYouLayout());
  }, [dispatch]);
  const { layout, data } = useAppSelector(
    (state: any) => state.getReadyForYouLayoutSlice
  );
  const { storeID, storeRegion } = useStoreDetails();
  const [products, setProducts] = useState(layout?.featuredproducts || {});

  useEffect(() => {
    if (!layout?.featuredproducts?.productIds?.length) return;
    const getProductsData = async () => {
      try {
        const productArray = layout?.featuredproducts?.productIds.map(
          (item: any) => ({ item_id: item })
        );
        const productData: any = await fetchAlgoliaProduct(
          productArray,
          storeID,
          storeRegion
        );

        setProducts((prev: any) => ({
          ...prev,
          ...layout?.featuredproducts,
          products: productData,
        }));
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };

    void getProductsData();
  }, [storeID, storeRegion, layout]);

  return (
    <>
      <Box>
        <SiteContainer>
          <Row>
            <Columns>
              <AEMBreadcrumb breadcrumb={breadcrumb} data={data} />
            </Columns>
          </Row>
        </SiteContainer>
      </Box>
      <Box as="div" className="flex flex-col">
        {layout?.banner && (
          <Box
            as="div"
            className="flex flex-col min-[1921px]:w-[1440px] min-[1921px]:mx-auto"
          >
            <InnerBannerFull
              imageSrc={
                layout?.banner?.image
                  ? AemHost + layout?.banner?.image
                  : "/ready-for-you/ready-for-you-banner.jpg"
              }
              imageAlt={"BBQ Season"}
              className="custom-container-class !bg-brandBlack"
              contentClass="gap-4 px-3 pt-6 pb-6 md:pt-12 md:pb-12 lg:max-w-[496px] md:pb-12 lg:py-4"
              imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
            >
              <Text
                as="h1"
                className="font-sans text-xl xs:text-3xl 2md:text-5xl font-bold text-brandWhite"
              >
                {layout?.banner?.title && "Ready to go when you are"}
              </Text>
            </InnerBannerFull>
          </Box>
        )}
        {layout?.sectionheadinglink_960448393 && (
          <Box
            as="div" className="mt-3 lg:mt-6">
            <SectionHeadingLink props={layout?.sectionheadinglink_960448393} />
          </Box>
        )}
        {layout?.multibscards && <SterlingCards props={layout?.multibscards} />}
        {(layout?.sectionheadinglink_1792115399 || layout?.featuredproducts || layout?.text) &&
          <Box as="div" className="bg-grey50 py-6 lg:py-12  mt-6 lg:mt-12">
            {layout?.sectionheadinglink_1792115399 && (
              <Box
                as="div"
                className="mx-auto px-6 2md:px-12 max-w-[1536px] w-full"
              >
                <Text
                  as="h2"
                  className="text-2xl xs:text-3xl font-sans mb-4 lg:mb-6"
                >
                  {layout?.sectionheadinglink_1792115399?.heading}
                </Text>
              </Box>
            )}

            {layout?.featuredproducts && <FeaturedProductListing props={products} color={"bg-100"} />}

            {layout?.text && (
              <Box
                as="div"
                className="mx-auto px-6 2md:px-12 max-w-[1536px] w-full mt-4 lg:mt-8 [&>p]:text-body"
              >
                {RenderHTML(layout?.text?.text)}
              </Box>
            )}
          </Box>}
        <OurProducts />
      </Box>
    </>
  );
};
export default ReadyForYou;