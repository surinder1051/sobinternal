// javascript-obfuscator:disable
"use client";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import ArticleSingle from "./_component/ArticleSingle";
import dynamic from "next/dynamic";
import { setCurrentPage } from "@/utils/redux/ads";
import NotFound from "@/app/not-found";
import { analyticsViewEvent } from "@/services/algolia/analytics";
import { algoliaConfig } from "@/services/algolia/config";
import { Box, Columns, Row } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { fetchAlgoliaProduct } from "@/helpers/shoppingListHelper";

const ArticleLayout: any = {
  "how-to": dynamic(() => import("./HowToDetail")),
  "recipe-list": dynamic(() => import("./RecipeDetail")),
  "product-list": dynamic(() => import("./ProductDetail")),
  "article-page": dynamic(() => import("./ArticleListingDetail")),
};

interface ArticlePageProps {
  slug?: string | null;
  layout: any;
  data: any;
}

const ArticlePage: React.FC<ArticlePageProps> = ({ data, layout }) => {
  const dispatch = useAppDispatch();
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const { storeID, storeRegion } = useStoreDetails();
  const [products, setProducts] = useState<any>({});
    useEffect(() => {
    const getProductsData = async () => {
      try {
        const productArray = Array.isArray(data?.featuredProducts) ? data?.featuredProducts.map((item: any) => ({ item_id: item })) : [];
        const productData = await fetchAlgoliaProduct(
          productArray,
          storeID,
          storeRegion
        );
        setProducts(productData)
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };

    void getProductsData();
  }, [storeID, storeRegion, data]);
  useEffect(() => {
    dispatch(setCurrentPage("/articles/[slug]"));
    if (data?.objectID) {
      analyticsViewEvent({
        kind: "articles",
        index: algoliaConfig.indexNames.articles,
        objectIDs: [data?.objectID],
        userToken: Uid ?? undefined,
      });
    }
  }, [dispatch, data]);

  const renderPage = (page: string) => {
    const Component = ArticleLayout[page];
    if (!Component) {
      return null;
    }
    return <Component data={data} />;
  };

  const breadcrumb = [
    { text: "Home", href: "/", ariaLabel: "Go to Home" },
    {
      text: "Articles",
      href: "/articles",
      ariaLabel: "Go to Store Locator",
    },
    {
      text: data?.bannerText,
      href: null,
      ariaLabel: `${data?.bannerText}`,
    },
  ];
  let content;

  if (data?.articleType) {
    content = (
      <>
        <Box>
          <SiteContainer>
            <Row>
              <Columns>
                <BreadcrumbWrapper breadcrumbList={breadcrumb} />
              </Columns>
            </Row>
          </SiteContainer>
        </Box>
        <ArticleSingle
          layout={layout}
          bannerimgHeight={300}
          buttonLink={data?.discoverMoreInspirationurl}
          bannerimgWidth={1920}
          bannerimgalt="Article Banner"
          bannersrc={data?.bannerImage}
          relatedArticleslist={data?.articleList}
          bannertitle={data?.bannerText}
          postedDate={data?.postedDate ?? "Date not available"}
          author={data?.postedBy}
          id={data?.objectID}
          relatedArticleText={data?.relatedArticles}
          buttonText={data?.discoverMoreInspiration}
          showRelatedArticles={
            Array.isArray(data?.articleList) && data?.articleList?.length > 0
          }
          video={data?.videoUrl}
          thumbnail={
            data?.videoThumbnail == ""
              ? "/article/article-banner-image.jpg"
              : data?.videoThumbnail
          }
          data={data}
          products={products}
        >
          {renderPage(data?.articleType)}
        </ArticleSingle>
      </>
    );
  } else {
    content = NotFound();
  }
  return <>{content}</>;
};

export default ArticlePage;
