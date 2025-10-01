import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import ArticleFaq from "./_component/ArticleFaq";
import HeroTiles from "./_component/HeroTiles";
import ArticleTiles from "./ArticleTile";

interface ArticleDetailProps {
  data: any;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ data }) => {
  return (
    <>
      {(data?.heroTilesArticle || data?.heroBannerWithCta || data?.faqs) && (
        <Box
          as="div"
          className={`article-detail mx-auto max-w-[1920px] ${!data?.bottomDescription && !data?.description && !data?.articleInitialText && "lg:my-12 my-6 "} ${!data?.articelList && "mb-12"} `}
        >
          <SiteContainer>
            <Box as="div" className={`max-w-[1196px] mx-auto`}>
              <Box as="div" className="flex flex-col gap-2">
                {Array?.isArray(data?.heroTilesArticle) &&
                  data?.heroTilesArticle?.length > 0 && (
                    <HeroTiles tiles={data?.heroTilesArticle} />
                  )}

                {Array?.isArray(data?.heroBannerWithCta) &&
                  data?.heroBannerWithCta?.length > 0 && (
                    <ArticleTiles tiles={data?.heroBannerWithCta} />
                  )}

                {Array.isArray(data?.faqs) && data?.faqs.length > 0 && (
                  <ArticleFaq faqs={data?.faqs} title={data?.faqTitle} />
                )}
              </Box>
            </Box>
          </SiteContainer>
        </Box>
      )}
    </>
  );
};

export default ArticleDetail;
