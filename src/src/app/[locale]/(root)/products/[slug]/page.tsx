import { fetchAemContent } from "@/services/aem";
import ProductDetailPage from "@/templates/products/ProductDetailPage";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { searchBySingleIndex } from "@/services/algolia/server";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import { getStoreFromCookies, truncateDescription } from "@/helpers/addServerFunctions";
import { promotionMapping } from "@/utils/promotions";

// import { setCurrentPage } from "@/utils/redux/ads";
// import { Metadata } from "next";
const indexName = ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX ?? "";
const getProductBySlug = async (
  slug: string,
  storeID: string | undefined,
  storeRegion: string | undefined
) => {
  try {
    const filters = `pageSlug:"${slug}" AND ${getAlcoholStoreFilter(storeID, storeRegion, null, true)}`;

    const productData = await searchBySingleIndex({
      indexName,
      searchParams: {
        filters: filters,
        hitsPerPage: 1000,
      },
    });
    const matchedProduct = productData.hits.find(
      (product: any) => product.storeId == storeID
    );

    if (matchedProduct) {
      const data = await promotionMapping([matchedProduct])
      return {
        info: matchedProduct,
        product: data,
        isAvailable: true,
      };
    }
    return {
      info: productData?.hits[0],
      product: [],
      isAvailable: false,
    };
  } catch (error) {
    console.error("Error fetching  Product:", error);
    return {};
  }
};

const getValidProductImage = (images: string[] = []) => {
  return images.find((img) => img?.startsWith("https")) || "";
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<any> {
  const slug = (await params)?.slug;
  const store = await getStoreFromCookies();
  const storeId =
    store?.storeId || process.env.NEXT_PUBLIC_DEFAULT_STORE_NUMBER;
  const storeRegion =
    store?.storeRegion || process.env.NEXT_PUBLIC_DEFAULT_STORE_REGION;
  try {
    const newProduct = await getProductBySlug(slug, storeId, storeRegion);
    const product = newProduct.info;
    const imageUrl = getValidProductImage(product?.images);
    const productDescription = await truncateDescription(product);
    return {
      title: `Buy ${product?.name || slug} | ${process.env.NEXT_PUBLIC_WEB_META_TITLE}`,
      description:
        productDescription ||
        `Shop ${product?.name} at ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Canada`,
      alternates: {
        canonical: `${webBaseUrl}/products/${slug}`,
      },
      openGraph: {
        title: `Buy ${product?.name || slug} | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
        description:
          productDescription ||
          `Shop ${product?.name} at ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
        url: `${webBaseUrl}/products/${slug}`,
        type: "website",
        images: imageUrl
          ? [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt: product?.name || "Product Image",
            },
          ]
          : [],
      },
    };
  } catch (err) {
    return {
      title: `Buy ${slug} | ${process.env.NEXT_PUBLIC_WEB_META_TITLE}.`,
      description: `Shop ${slug} at ${process.env.NEXT_PUBLIC_WEB_META_TITLE}.`,
      alternates: {
        canonical: `${webBaseUrl}/products/${slug}`,
      },
    };
  }
}

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const slug = (await params)?.slug;
  const disclaimerData = await fetchAemContent(AEM_LAYOUT_PATH.PRODUCT_DETAIL);
  const store = await getStoreFromCookies();
  const storeId =
    store?.storeId || process.env.NEXT_PUBLIC_DEFAULT_STORE_NUMBER;
  const storeRegion =
    store?.storeRegion || process.env.NEXT_PUBLIC_DEFAULT_STORE_REGION;
  const newProduct =
    (await getProductBySlug(slug, storeId, storeRegion)) || null;
  const { info } = newProduct
  const nutritionalInformation = info?.nutritionalInformation || null
  const product = newProduct?.product?.[0];

  const SceneData = ["NNNNNNNNNNNNNNNN", "YYYYYYYYYYYYYYYY"].includes(product?.memberType) && ["No Min Condition QTY 1", "YES Min Condition QTY 1", "YES Min Condition QTY 2", "YES Min Condition QTY 3", "multi promo type 2"].includes(product?.offerIdentifier) && [1, 2, 3, 4, 5, 6, 7]?.includes(product?.rewardType);
  const SceneNormalPrice = ["No Min Condition", "No Min Condition with Multi Promo", "multi promo type 2"].includes(product?.offerIdentifier) && product?.memberType === "YYYYYYYYYYYYYYYY"

  const expireDate = product?.promotionEndDate && new Date(Number(product?.promotionEndDate) * 1000)?.toISOString()?.slice(0, 10);

  const schemaData = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product?.name || info?.name,
    image: product?.images || info?.images,
    description: product?.description || info?.description,
    sku: product?.articleNumber || info?.articleNumber,
    brand: {
      "@type": "Brand",
      name: product?.brand || info?.brand,
    },
    offers: {
      "@type": "Offer",
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/products/${slug}`,
      availability: `https://schema.org/${(product?.inStock || info?.inStock) ? "InStoreOnly" : "OutOfStock"}`,
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: `${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`,
      },
      price: (() => {
        if (product) {
          if (["AMT OFF", "Customer Price"].includes(product?.rewardDescription)) {
            return product?.memberPrice || product?.salePrice || product?.price;
          }
          return product?.price;
        }
        return info?.price;
      })(),

      priceCurrency: info?.promotions?.[0]?.currencyCode || "CAD",

      ...(product && expireDate && { priceValidUntil: expireDate }),

      ...(product && (SceneData || SceneNormalPrice || product?.rewardDescription) && {
        priceSpecification: [
          {
            "@type": "UnitPriceSpecification",
            price: (["AMT OFF", "Customer Price"].includes(product?.rewardDescription) &&
              (product?.memberPrice || product?.salePrice)) ||
              product?.price || info?.price,
            priceCurrency: info?.promotions?.[0]?.currencyCode || "CAD",
            ...(expireDate && { priceValidUntil: expireDate }),
            ...((SceneData || SceneNormalPrice) && {
              validForMemberTier: {
                "@type": "MemberProgramTier",
                "@id": "https://www.sobeys.com/sceneplus",
                name: "Scene+"
              }
            })
          },

          ...(product?.rewardDescription === "AMT OFF" && product?.salePrice ? [{
            "@type": "UnitPriceSpecification",
            price: product.salePrice,
            priceCurrency: info?.promotions?.[0]?.currencyCode || "CAD"
          }] : []),

          ...(["AMT OFF", "Customer Price"].includes(product?.rewardDescription) ? [{
            "@type": "UnitPriceSpecification",
            priceType: "https://schema.org/StrikethroughPrice",
            price: product.price,
            priceCurrency: info?.promotions?.[0]?.currencyCode || "CAD"
          }] : [])
        ]
      }),
    },
    nutrition: nutritionalInformation ? {
      "@type": "NutritionInformation",
      servingSize: nutritionalInformation?.servingSize,
      calories: nutritionalInformation?.caloriesRoundedOffValue,
      fatContent: nutritionalInformation?.fatRoundedOffValue ? `${nutritionalInformation?.fatRoundedOffValue} g` : "",
      saturatedFatContent: nutritionalInformation?.saturatedFatRoundedOffValue ? `${nutritionalInformation?.saturatedFatRoundedOffValue} g` : "",
      transFatContent: nutritionalInformation?.transFatRoundedOffValue,
      omega3Content: nutritionalInformation?.omega3PublishNutritional,
      omega6Content: nutritionalInformation?.omega6PublishNutritional,
      cholesterolContent: nutritionalInformation?.cholesterolRoundedOffValue,
      sodiumContent: nutritionalInformation?.sodiumRoundedOffValue ? `${nutritionalInformation?.sodiumRoundedOffValue} g` : "",
      carbohydrateContent: nutritionalInformation?.carbohydratesRoundedOffValue ? `${nutritionalInformation?.carbohydratesRoundedOffValue} g` : "",
      fiberContent: nutritionalInformation?.fibreRoundedOffValue ? `${nutritionalInformation?.fibreRoundedOffValue} g` : "",
      sugarContent: nutritionalInformation?.sugarRoundedOffValue ? `${nutritionalInformation?.sugarRoundedOffValue} g` : "",
      proteinContent: nutritionalInformation?.proteinRoundedOffValue ? `${nutritionalInformation?.proteinRoundedOffValue} g` : "",
      calciumContent: nutritionalInformation?.calciumRoundedOffValue ? `${nutritionalInformation?.calciumRoundedOffValue} g` : "",
      ironContent: nutritionalInformation?.ironRoundedOffValue ? `${nutritionalInformation?.ironRoundedOffValue} g` : "",
      potassiumContent: nutritionalInformation?.potassiumRoundedOffValue ? `${nutritionalInformation?.potassiumRoundedOffValue} g` : "",
    } : "{}"
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <ProductDetailPage
        params={params}
        disclaimerData={disclaimerData}
        item={product}
        isAvailable={newProduct.isAvailable}
        store={store}
      />
    </>
  );
};

export default Page;
