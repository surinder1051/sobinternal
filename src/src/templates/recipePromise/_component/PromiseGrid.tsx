import { Card, CardFooter, CardHeader } from "@dxp-feed/ui/Card";
import Link from "@/components/Link";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { Button } from "@dxp-feed/ui/Button";
import { SiteContainer } from "@/components/Container";
import { AemHost } from "@/utils/constant";

const RecipePromiseGrid: React.FC<{ props: any }> = ({ props }) => {
  const recipeGrid = props?.[":items"];
  if (!recipeGrid) return null;
  return (
    <SiteContainer className="flex flex-col lg:gap-8 gap-4 w-full mx-auto !p-0">
      <Box className="grid [&>div>div:first-child]:xl:pt-[47%] [&>div>div:first-child]:2md:pt-[40%] [&>div>div:first-child]:pt-[22%] [&>div>div:first-child]:xl:!min-h-[218px] [&>div>div:first-child]:2md:!min-h-[168px] [&>div>div:first-child]:!min-h-[135px] [[&_a>img]:!h-[168px] [&_a>div]:font-sans gap-6 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-3">
        {Object.keys(recipeGrid).map((columnKey) => {
          const column =
            recipeGrid[columnKey]?.[":items"]?.["bscards"] ||
            recipeGrid[columnKey]?.[":items"]?.["bscards_copy"] ||
            recipeGrid[columnKey]?.[":items"]?.["bscards_copy_copy"];

          if (!column) return null;

          return (
            <Card className="relative" key={columnKey}>
              <Box
                as="div"
                className="relative bg-grey300 min-h-[190px] overflow-hidden pt-[57%] md:pt-[58%] xl:pt-[53%]"
              >
                
                  <ImageWrapper
                    src={AemHost + column?.image || ""}
                    alt={column?.heading || "Recipe Image"}
                    fill
                    className="absolute top-0 left-0 object-cover focus: !outline-offset-[-1px]"
                    tabIndex={0}
                  />
                
                <Box
                  as="div"
                  className="absolute bottom-2 right-3 flex gap-2 flex-col"
                >
                  <Box
                    as="div"
                    className="rounded-full cursor-pointer bg-brandWhite"
                  ></Box>
                </Box>
              </Box>

              <CardHeader className="border-none p-6 !pb-0">
            
                  <Box as="div" className="text-xl font-bold mb-4">
                    <Text as="h2">{column?.heading || "No Title"}</Text>
                  </Box>
              
              </CardHeader>

              <CardFooter className="p-6 !pt-0 !border-t-0 bottom-0">
                {Array.isArray(column?.ctaList) &&
                  column.ctaList.length > 0 && (
                    <Box className="mt-6 flex 2xs:gap-4 gap-1 items-end">
                      {column.ctaList.map((cta: any, index: number) => (
                        <Button
                          key={index + "key"}
                          variant={
                            cta.linkType === "themeBtn" ? "primary" : "outline"}
                          className="font-normal !text-body py-[8.5px] px-6 w-full 2xs:w-auto"
                         asChild
                        >
                          <Link
                            href={cta?.link || "#"}
                            aria-label={cta.linkTitle}
                            className="!text-body"
                            target={cta.target || "_self"}
                          >  {cta.linkTitle || "Default Title"}</Link>
                        
                        </Button>
                      ))}
                    </Box>
                  )}
              </CardFooter>
            </Card>
          );
        })}
      </Box>
    </SiteContainer>
  );
};

export default RecipePromiseGrid;
