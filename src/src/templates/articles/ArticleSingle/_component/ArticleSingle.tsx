import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { Separator } from "@dxp-feed/ui/Separator";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import RelatedArticles from "./RelatedArticles";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import { useAppSelector, useState } from "@/utils/hooks/reactUseCustomHooks";
import { usePathname } from "next/navigation";
import {
  emailShareHandler,
  facebookShareHanlder,
  pinterestShareHandler,
  xShareHandler,
} from "../../_components/ShareFeature";
import { AddFULLAEMURL } from "../../CommonFunctions";
import { AemHost } from "@/utils/constant";
import useInteractionEventAnalytics from "@/utils/hooks/useInteractionEventAnalytics";
import BannerWithLowerText from "@/components/ContentPage/BannerWithLowerText";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import EmblaShopSlider from "@/templates/slider/emblaShopSlider";
import "@/styles/emblaProductSlider.css";
interface ArticleDetailProps {
  children?: React.ReactNode;
  bannersrc?: string;
  bannerimgalt?: string;
  bannerimgHeight?: number;
  bannerimgWidth?: number;
  titlebgColor?: string;
  bannertitle?: string;
  postedDate?: string;
  author?: string;
  showRelatedArticles?: boolean;
  buttonText?: string;
  id?: string;
  relatedArticleslist?: any;
  video?: any;
  thumbnail?: any;
  buttonLink: any;
  layout: any;
  relatedArticleText: string;
  data: any;
  products: any;
}

const ArticleSingle: React.FC<ArticleDetailProps> = ({
  children,
  id,
  bannertitle,
  bannerimgHeight,
  bannersrc,
  bannerimgalt,
  bannerimgWidth,
  titlebgColor = "bg-brandSecondary",
  showRelatedArticles = true,
  relatedArticleslist,
  video,
  thumbnail,
  layout,
  relatedArticleText,
  data,
  products
}) => {
  const pathname = usePathname();
  const socialLinks = [
    { icon: "icon-facebook", href: "#", cta: facebookShareHanlder },
    { icon: "icon-pinterest", href: "#", cta: pinterestShareHandler },
    { icon: "icon-twitter", href: "#", cta: xShareHandler },
    { icon: "icon-share", href: "#", cta: emailShareHandler },
  ];

  const handleEvent = useInteractionEventAnalytics();
  const handleShareAlgoliaEvent = () => {
    if (id) {
      handleEvent({ id, type: "articles", eventType: "share" });
    }
  };

  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");
  const [playVideo, setplayVideo] = useState(false);

  const BannerProps = {
    title: bannertitle,
    video: video,
    thumbnail: thumbnail,
    image: bannersrc,
    bannerimgHeight: bannerimgHeight,
    bannerimgWidth: bannerimgWidth,
    bannerimgalt: bannerimgalt,
    titlebgColor: titlebgColor,
  };

  return (
    <Box as="div" className="article-detail mx-auto max-w-[1920px]">
      <BannerWithLowerText props={BannerProps}/>
      {/* Article Content */}
      <SiteContainer>
        <Box as="div" className="max-w-[1196px] mx-auto article-content">
          <Box
            as="div"
            className="flex flex-col items-center justify-center gap-4 mb-6"
          >
            {/* Social Links - Dynamic */}
            {socialLinks.length > 0 && (
              <Box
                as="div"
                className="flex flex-row items-center justify-center gap-2"
              >
                {socialLinks.map((link, index) => (
                  <Button
                    aria-label={link?.icon}
                    key={index + "key"}
                    variant={"voila"}
                    className="rounded-full border border-grey350 h-[33px] w-[33px] justify-center items-center flex"
                    onClick={() => {
                      link?.cta(
                        { title: bannertitle, featuredImage: bannersrc },
                        pathname
                      );
                      handleShareAlgoliaEvent();
                    }}
                  >
                    <Box
                      as="span"
                      className={`${link.icon} text-brandSecondary`}
                    />
                  </Button>
                ))}
              </Box>
            )}
          </Box>

          <Separator className="bg-grey350" />
        </Box>
      </SiteContainer>
      <Box />

      {data?.articleInitialImage && (
        <ImageWrapper
          alt={data?.heading ?? "Image description"}
          src={AemHost + data?.articleInitialImage || ""}
          height={550}
          width={1000}
          className="w-auto max-h-[500px] mx-auto mt-5"
        />
      )}

      {(data?.heading || data?.description || data?.articleInitialText) && (
        <SiteContainer
          className={`flex flex-col lg:pt-6 pt-6 px-6 2md:px-12 xl:px-0 !max-w-[1196px] mx-auto`}
        >
          {data?.articleInitialText && (
            <Box
              as="div"
              className={`font-body [&_.certified-page>h3]:my-4 [&>p:first-child]:!mt-6 [&>ul>li>a]:text-brandSecondary [&>p]:keep-all [&>ul>li>b>a]:text-brandSecondary [&>ul>li>b>a]:underline [&>ul>li>b>a:hover]:no-underline [&>ul>li>a]:underline [&>ul>li>a:hover]:no-underline
              space-y-6 lg:space-y-5 [&>p>a]:underline hover:[&>p>a]:no-underline [&>p>a]:text-brandSecondary [&>table>tbody>tr>td>a]:underline hover:[&>table>tbody>tr>td>a]:no-underline [&>table>tbody>tr>td>a]:text-brandSecondary [&>p>b]:inline-block [&>table]:border [&>table]:border-grey350 first:[&>table>tbody>tr>td]:font-medium first:[&>table>tbody>tr]:bg-[--grey100] [&>table>tbody>tr]:border-b [&>table>tbody>tr]:border-dashed [&>table>tbody>tr]:border-grey350 first:[&>table>tbody>tr]:border-0 [&>table>tbody>tr>td]:p-4 [&>table>tbody>tr>td]:pl-0 empty:[&>p]:hidden [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:font-sans [&>h3]:text-xl [&>h3]:font-bold [&>h3]:mb-4 [&>h3]:font-sans [&>h4]:text-md [&>ul]:list-disc [&>ul]:ms-5 [&>ol]:list-decimal [&>ol]:ms-5 [&>ul]:space-y-1 [&>ol]:space-y-4 marker:[&>ol>li]:text-base [&>p:last-child]:!pb-0 [&>p]:!mt-4 [&>table]:flex [&>table]:overflow-scroll [&>div>a]:break-words [&>a]:break-words [&>div>div>a]:break-words  whitespace-normal break-words  [&>h2>a]:underline [&>h2>a]:text-brandSecondary [&>h2>a]:font-sans [&>h2>a]:text-xl [&>h2>a]:font-bold [&>h2>a:hover]:no-underline &>h2>a]:underline [&>a]:text-text-brandSecondary [&>a]:font-sans [&>a]:text-xl [&>a]:font-bold [&>a:hover]:no-underline [&>h3>a]:underline [&>h3>a]:text-brandSecondary [&>h3>a]:font-sans [&>h3>a]:text-xl [&>h3>a]:font-bold [&>h3>a:hover]:no-underline [&div>p:last-child]:pb-0  [&>p]:break-keep [&>p>b>a]:text-brandSecondary [&>p>b>a]:text-lg [&>p>b>a:hover]:no-underline [&>p>b>a]:underline 
               `}
            >{RenderHTML(AddFULLAEMURL(data?.articleInitialText))}</Box>
          )}

          {data?.heading && (
            <Text as="h2" className="text-2xl font-sans mb-2">
              {data?.heading}
            </Text>
          )}
          {data?.description && (
            <Box
              as="div"
              className="[&>p>a]:text-brandSecondary [&>p]:mb-4 [&>ul]:mb-4 [&>ul]:pl-6 [&>p>a:hover]:no-underline [&>p>a]:underline [&>h2]:text-2xl [&>h2]:font-sans"
            >{RenderHTML(data?.description)}</Box>
          )}
        </SiteContainer>
      )}
      {children}
      {data?.bottomDescription && (
        <SiteContainer className="flex lg:pb-12 pb-6 flex-col px-6 2md:px-12 xl:px-0 max-w-[1196px] mx-auto [&>div>h2]:text-xl [&>div>ul>li]:mb-3 [&>p]:mb-3 [&>div>h2]:font-sans [&>div>h2]:font-bold [&>div>ul]:pl-4 [&>div>h2]:my-4  [&>div>h2]:first-child:mt-0">
          <Box
            as="div"
          >{RenderHTML(data?.bottomDescription)}</Box>
        </SiteContainer>
      )}
      {!showRelatedArticles && (
        <AdSlot
          id={adsScript?.[path]?.leaderboardBottom?.id}
          className="max-w-[320px] md:max-w-[728px] lg:max-w-[970px] m-auto [&_iframe]:m-auto pb-6"
        />
      )}
      {/* Related Articles Section */}
      {products.length>0 &&
        <Box as="div" className={`py-6 lg:pt-12  md:pb-6 lg:pb-[38px] bg-grey50 ${!showRelatedArticles && "lg:mb-12 mb-6"}`}>
         <SiteContainer>
          <Box as="div" className="max-w-[1196px] mx-auto flex flex-col gap-6 grillingGuideProducts">
          {data?.featuredProductsTitle && 
          <Text as="h3" className="font-sans font-bold !text-2xl text-center">{data?.featuredProductsTitle}</Text>}
         
        <EmblaShopSlider

          displayedFrom={"homeContentPage"}
          homeProductData={products || []}
          base={1}
          xsm={2}
          sm={2.1}
          md={3.5} 
          sectionTitle={
            data?.featuredProductsTitle
          }
        />
        
            </Box>
            </SiteContainer>
        </Box>
      }
      {/* Related Articles Section */}
      {showRelatedArticles && (
        <Box as="div" className="bg-grey50 mt-6 lg:mt-8">
          <Box
            as="div"
            className="mx-auto px-6 2md:px-12 max-w-[1536px] !pl-6 !pr-0 2md:!pl-12 lg:!px-12"
          >
            <Box className="flex flex-col lg:py-12 py-6">
              {relatedArticleText ? (
                <Text
                  as="h3"
                  className="text-2xl text-center font-sans flex flex-col mb-4 lg:mb-8"
                >
                  {"Related Articles"}
                </Text>
              ) : (
                <></>
              )}
              <RelatedArticles data={relatedArticleslist} layout={layout} />
            </Box>
          </Box>
          <AdSlot
            id={adsScript?.[path]?.leaderboardBottom?.id}
            className="max-w-[320px] md:max-w-[728px] lg:max-w-[970px] m-auto [&_iframe]:m-auto pb-6"
          />
        </Box>
      )}
    </Box>
  );
};

export default ArticleSingle;
