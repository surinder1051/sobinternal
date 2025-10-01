"use server";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import { getPromotionsAlgoliaFilter } from "@/helpers/useCommonFunctions";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { searchByMultiIndex } from "@/services/algolia/server";
import { FLYER_PROMOTIONS_SOURCE } from "@/utils/constant";
import { getUnixTime } from "date-fns";

type AlgoliaMultiIndexResponse = {
  results: Array<{
    hits: any[];
    [key: string]: any;
  }>;
};

export async function searchMultiIndex({
  homeContentData,
  storeID,
  storeRegion,
}: {
  homeContentData: any;
  storeID: string;
  storeRegion: string;
}) {
  const currentDate = getUnixTime(new Date());
  const aemBbqIds =
    homeContentData?.containerData?.columncontrol_898695505?.[":items"]?.[
      "column-1"
    ]?.[":items"]?.featuredproducts?.productIds;

  const bbqItemsQuery = aemBbqIds?.some?.((i: string) => i.includes("_"))
    ? aemBbqIds
        ?.filter?.((i: string) => i.includes("_"))
        ?.map?.((i: string) => `objectID:${i}_${storeID}`)
    : aemBbqIds?.map((id: string) => `articleNumber:${id}`);
  const summerBbqItems = bbqItemsQuery?.join(" OR ");

  const bbqFilters = summerBbqItems
    ? `(${summerBbqItems}) AND ${getAlcoholStoreFilter(storeID, storeRegion)}`
    : getAlcoholStoreFilter(storeID, storeRegion);

  const aemFreshItems =
    homeContentData?.containerData?.columncontrol?.[":items"]?.["column-2"]?.[
      ":items"
    ]?.featuredproducts?.productIds;

  const freshBreadItemIds = aemFreshItems?.some?.((i: string) =>
    i.includes("_")
  )
    ? aemFreshItems
        ?.filter?.((i: string) => i.includes("_"))
        ?.map?.((i: string) => `objectID:${i}_${storeID}`)
    : aemFreshItems?.map((id: string) => `articleNumber:${id}`);

  const breadItems = freshBreadItemIds?.join(" OR ");

  const freshBreadFilters = breadItems
    ? `(${breadItems}) AND ${getAlcoholStoreFilter(storeID, storeRegion)}`
    : getAlcoholStoreFilter(storeID, storeRegion);

  const specificDealsfilters = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter()} AND brand:"PIM Brandtest24453"`;

  const flyerOffersDatafilters = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter(true)}`;

  const massOffersDatafilters = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter()}`;

  const queries = [
    {
      indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
      filters: bbqFilters,
    },
    {
      indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
      filters: freshBreadFilters,
    },
    {
      indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
      filters: specificDealsfilters,
    },
    {
      indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
      filters: flyerOffersDatafilters,
    },
    {
      indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
      filters: massOffersDatafilters,
    },
  ];

  const validQueries = queries.filter(
    (q) => q.filters && q.filters.trim() !== ""
  );

  return (await searchByMultiIndex(validQueries)) as AlgoliaMultiIndexResponse;
}
