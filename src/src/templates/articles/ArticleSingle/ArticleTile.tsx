import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { Box, Text } from "@dxp-feed/ui";
import { Button } from "@dxp-feed/ui/Button";
import Link from "@/components/Link";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { dataLayerArticleToRecipe } from "@/helpers/dataLayer";
const ArticleTiles = ({ tiles }: any) => {
  return (
    <>
      {tiles?.map((item: any, index: number) => (
        <Box
          as="div"
          key={index + 1}
          className={`h-full grid grid-cols-1 lg:grid-cols-[33.33%_66.66%] gap-8 w-full mt-6  items-center`}
        >
          {/* Image */}
          <Box
            as="div"
            className={`lg:max-w-[396px] ${item?.heroimagePosition === "left" ? "order-1" : "order-2"}`}
          >
            <Box as="div" className="relative h-full w-full">
              <ImageWrapper
                src={AemHost + item?.heroBannerimagePath || ""}
                alt={item?.heroBannerTitle}
                width={300}
                height={700}
                className="h-full w-full bg-gray-50 object-cover"
              />
            </Box>
          </Box>

          {/* Content */}
          <Box
            as="div"
            className={`w-full ${item?.heroimagePosition === "left" ? "order-1" : "order-2"}`}
          >
            <Box
              as="div"
              className="[&>h2]:text-xl [&>h3]:font-sans [&>h3]:font-extrabold space-y-4 [&>h3]:text-xl [&>p]:text-base [&>div>p>strong]:my-2 [&>div>p>strong]:block"
            >
              {item?.heroBannerTitle && (
                <Text as="h3">{item?.heroBannerTitle}</Text>
              )}

              <Box>{RenderHTML(item?.heroBannerdescription)}</Box>
              {item?.ctaUrl && (
                <Box as="div" className="articleBtn">
                  <Button
                    variant="primary"
                    className="max-w-max inline-flex font-normal text-body"
                    asChild
                  >
                    <Link
                      href={item?.ctaUrl}
                      target="_blank"
                      aria-label="Learn More"
                      onClick={() => {
                        dataLayerArticleToRecipe({
                          event: "cta_click",
                          click_text: item?.title,
                          click_url: window.location.href,
                          page_title: document.title,
                          pageName: "Articles",
                        });
                      }}
                    >
                      {item?.ctaText}
                    </Link>
                  </Button>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      ))}
    </>
  );
};

export default ArticleTiles;
