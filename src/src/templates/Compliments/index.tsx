"use client";

import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import PageContainer from "@/components/Common/PageContainer";
import ComplimentsMap from "./_component/ComponentMap";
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

interface ComplimentsProps {
  data: any;
}

const Compliments = ({ data }: ComplimentsProps) => {
  const { ItemsOrder, Items }: any = DestructureAEMLayout(data);

  const [updatedItems, setUpdatedItems] = useState<any>(Items);

  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Compliments", href: null },
  ];

  const { storeID, storeRegion } = useStoreDetails();
  const [loading, setLoading] = useState(false);

  const mergedArray = useMemo(() => {
    return [
      ...(Items?.featuredproducts_cop?.productIds ?? []),
      ...(Items?.featuredproducts_cop_412302342?.productIds ?? []),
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

        const productComponents = [
          "featuredproducts_cop_412302342",
          "featuredproducts_cop",
        ];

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
        componentMap={ComplimentsMap}
        layout={ItemsOrder}
        props={updatedItems}
      />
    </Box>
  );
};

export default Compliments;
