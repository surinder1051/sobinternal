"use client";

import "@/styles/emblaMainSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import PageContainer from "@/components/Common/PageContainer";
import SummerMap from "./_component/ComponentMap";
import {
  DestructureAEMLayout,
  matchedProducts,
} from "@/helpers/ServerFuncytions";
import {
  useEffect,
  useMemo,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { fetchAlgoliaProduct } from "@/helpers/shoppingListHelper";
import Loader from "@/components/Loader";

const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Summer", href: null },
];

const SummerPage: any = ({ data }: any) => {
  const { ItemsOrder, Items } = DestructureAEMLayout(data);
  const [updatedItems, setUpdatedItems] = useState<any>(Items);
  const { storeID, storeRegion } = useStoreDetails();
  const [loading, setLoading] = useState(false);

  const mergedArray = useMemo(() => {
    return [
      ...(Items?.featuredproducts?.productIds ?? []),
      ...(Items?.columncontrol?.[":items"]?.["column-2"]?.[":items"]
        ?.featuredproducts?.productIds ?? []),
    ];
  }, [Items]);

  useEffect(() => {
    const getProductsData = async () => {
      try {
        if (mergedArray.length == 0) {
          return [];
        }
        setLoading(true);
        const productArray = mergedArray.map((item) => ({ item_id: item }));
        const productData = await fetchAlgoliaProduct(
          productArray,
          storeID,
          storeRegion
        );

        const productComponents = ["featuredproducts"];

        const updated = { ...Items }; // Avoid mutating original Items
        if (storeID) {
          // First pass: update apple property for main components
          productComponents.forEach((item) => {
            if (updated?.[item]?.productIds) {
              updated[item].products = matchedProducts(
                productData,
                updated[item].productIds,
                storeID
              );
            }
          });
        }

        const nestedProductIds =
          Items?.columncontrol?.[":items"]?.["column-2"]?.[":items"]
            ?.featuredproducts?.productIds;

        if (nestedProductIds && storeID) {
          const matched = matchedProducts(
            productData,
            nestedProductIds,
            storeID
          );
          updated.columncontrol.products = matched;
        }
        setLoading(false);
        setUpdatedItems(updated);
      } catch (error) {
        setLoading(false);
        console.error("Error fetching product data:", error);
      }
    };

    void getProductsData();
  }, [storeID, storeRegion, mergedArray, Items]);
  if (loading) {
    return <Loader />;
  }
  return (
    <Box as="div">
      <Box>
        <SiteContainer>
          <AEMBreadcrumb data={data} breadcrumb={breadcrumb} />
        </SiteContainer>
      </Box>
      <PageContainer
        componentMap={SummerMap}
        layout={ItemsOrder}
        props={updatedItems}
      />
    </Box>
  );
};

export default SummerPage;
