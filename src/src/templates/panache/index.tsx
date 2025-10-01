"use client";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import ComponentMap from "./_component/ComponentMap";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import PageContainer from "@/components/Common/PageContainer";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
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
  { text: "Panache", href: null },
];
const Panache: any = ({ data }: any) => {
  const { ItemsOrder, Items } = DestructureAEMLayout(data);
  const [updatedItems, setUpdatedItems] = useState<any>(Items);
  const { storeID, storeRegion } = useStoreDetails();
  const [loading, setLoading] = useState(false);

  const mergedArray = useMemo(() => {
    return [
      ...(Items?.featuredproducts?.productIds ?? []),
      ...(Items?.featuredproducts_cop?.productIds ?? []),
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
        const productComponents = ["featuredproducts", "featuredproducts_cop"];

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

        setUpdatedItems(updated);
        setLoading(false);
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
    <Box as="div" className="flex flex-col lg:mb-12 mb-6">
      <Box>
        <SiteContainer>
          <Row>
            <Columns>
              <AEMBreadcrumb breadcrumb={breadcrumb} data={data} />
            </Columns>
          </Row>
        </SiteContainer>
      </Box>
      <PageContainer
        componentMap={ComponentMap}
        layout={ItemsOrder}
        props={updatedItems}
      />
    </Box>
  );
};
export default Panache;
