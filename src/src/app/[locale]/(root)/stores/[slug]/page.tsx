import notFound from "@/app/not-found";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { searchBySingleIndex } from "@/services/algolia/server";
import StoreDetailsPage from "@/templates/storeDetail/StoreDetailPage";
import { IListStores } from "@/utils/redux/storeLocator";
const indexName = ALGOLIA_INDEXES.STORES.PRIMARY_INDEX ?? "";
import { GoogleMapsProvider } from "@dxp-feed/google-map";
import { getSchemaData } from "@/templates/storeDetail/StoreMeta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params)?.slug;

  const result = await searchBySingleIndex({
    indexName,
    searchParams: {
      filters: `slug:${slug}`,
    },
  });

  const store = result?.hits?.[0];

  return {
    title: store?.locationName
      ? `${store.locationName} | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`
      : `Store Details | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
    description:
      store?.metaDescription ||
      `Shop at ${store?.locationName} for fresh groceries, quality food, and essential items at great prices for your home.`,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/stores/${store?.slug}`,
    },
  };
}

const getStoreDetailsBySlug = async (slug: string) => {
  try {
    const result = await searchBySingleIndex({
      indexName,
      searchParams: {
        filters: `slug:${slug}`,
      },
    });
    return result?.hits?.[0] || null;
  } catch (error) {
    console.error("Error in search:", error);
    return null;
  }
};

const StoreDetails = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const slug = (await params)?.slug;
  const storedata: IListStores = await getStoreDetailsBySlug(slug);
  if (!storedata) return notFound();
  const storeSchema = await getSchemaData(storedata);

  return (
    <>
      <GoogleMapsProvider
        apiKey={process.env.NEXT_PUBLIC_GOOGLE_API_KEY as string}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }}
        />
        <StoreDetailsPage storeData={storedata} />
      </GoogleMapsProvider>
    </>
  );
};

export default StoreDetails;
