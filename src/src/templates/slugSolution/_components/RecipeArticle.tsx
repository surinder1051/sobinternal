import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import ReceipeInspiration from "@/templates/common/ReceipeInspiration";
import { AemHost, RecipeImage } from "@/utils/constant";
import { Button } from "@dxp-feed/ui/Button";
import { Box } from "@dxp-feed/ui/Box";
import { Card } from "@dxp-feed/ui/Card";
import EmblaSlider from "@/components/EmblaSlider";
import { Text } from "@dxp-feed/ui";
const RecipeArticle = ({ props }: any) => {
  if (
    props?.recipeDetailsList?.length > 0 &&
    props?.recipeDetailsList?.[0]?.bannerImage
  ) {
    return (
      <SiteContainer>
        <EmblaSlider
          align="center"
          options={{ loop: false, align: "start", dragFree: true }}
          slidesPerView={{ base: 1.3, sm: 1.5, md: 2.5, lg: 3, xl: 3, xxl: 3 }}
          slidesToScroll={{
            base: 1,
          }}
          showControls={true}
          thumbnails={false}
          className="embla_ShopSlider embla_relatedArticle embla_slugslider"
        >
          {Array.isArray(props?.recipeDetailsList) &&
            props?.recipeDetailsList?.map((item: any) => (
              <Link href={"/articles/" + item?.pageSlug} key={item?.bannerText}>
                <Card className="h-full mt-0 mb-6">
                  <ImageWrapper
                    className="w-full lg:h-[247px] h-[200px] object-cover"
                    src={AemHost + item?.bannerImage}
                    alt={item?.title}
                    width={463}
                    height={247}
                  />
                  <Box as="div" className="p-6 flex flex-col gap-4">
                    <Text as="h3" className="text-xl font-extrabold">{item?.bannerText}</Text>
                    <Button
                      variant="outline"
                      className="text-body px-6 max-w-max"
                    >
                      Learn More
                    </Button>
                  </Box>
                </Card>
              </Link>
            ))}
        </EmblaSlider>
      </SiteContainer>
    );
  }

  return <ReceipeInspiration props={props} />;
};

export default RecipeArticle;
