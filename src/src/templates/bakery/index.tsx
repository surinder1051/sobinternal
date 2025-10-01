"use client";

import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import PageContainer from "@/components/Common/PageContainer";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import {
  DestructureAEMLayout,
  matchedProducts,
} from "@/helpers/ServerFuncytions";

import { fetchAlgoliaProduct } from "@/helpers/shoppingListHelper";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import {
  useEffect,
  useState,
  useMemo,
} from "@/utils/hooks/reactUseCustomHooks";
import Loader from "@/components/Loader";
import BakeryMap from "./_components/BakeyMap";

interface BakeryProps {
  data: any;
}

const Bakery = ({ data }: BakeryProps) => {
  // Destructure AEM Layout
  const { ItemsOrder, Items }: any = DestructureAEMLayout(data);

  // Use state to hold updated items
  const [updatedItems, setUpdatedItems] = useState<any>(Items);

  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Departments", href: null },
  ];

  const { storeID, storeRegion } = useStoreDetails();
  const [loading, setLoading] = useState(true);

  const mergedArray = useMemo(() => {
    return [
      ...(Items?.featuredproducts_cop?.productIds ?? []),
      ...(Items?.columncontrol?.[":items"]?.["column-2"]?.[":items"]
        ?.featuredproducts?.productIds ?? []),
    ];
  }, [Items]);

  useEffect(() => {
    const getProductsData = async () => {
      try {
        setLoading(true);
        const productArray = mergedArray.map((item) => ({ item_id: item }));
        const productData = await fetchAlgoliaProduct(
          productArray,
          storeID,
          storeRegion
        );

        const productComponents = ["featuredproducts"];

        const updated = { ...Items };

        if (storeID) {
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
    <Box as="div" className="flex flex-col">
      <Box>
        <SiteContainer>
          <Row>
            <Columns>
              <AEMBreadcrumb data={data} breadcrumb={breadcrumb} />
            </Columns>
          </Row>
        </SiteContainer>
      </Box>
      <PageContainer
        componentMap={BakeryMap}
        layout={ItemsOrder}
        props={updatedItems}
      />
    </Box>
  );
};

export default Bakery;
