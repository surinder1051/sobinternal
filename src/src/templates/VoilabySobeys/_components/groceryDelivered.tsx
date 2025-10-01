"use client";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { SiteContainer } from "@/components/Container";
import { Button } from "@dxp-feed/ui/Button";
import Link from "@/components/Link";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

export const GroceryDelivered = (props?: any) => {
  const groceryData = props?.props?.[":items"];
  return (
    <SiteContainer>
      <Box className="w-full my-6 lg:my-12">
        <Box as="div" className="grid xl:flex recipeContents lg:gap-6">
          {Object.entries(groceryData)
            .filter(([key]) => key.startsWith("column-"))
            .map(([columnKey, columnValue]: any) => {
              const column = columnValue?.[":items"];
              if (!column) return null;

              return (
                <Box key={columnKey} className="w-full xl:flex items-center">
                  {column?.title && (
                    <Box className="w-full mb-8 xl:mb-0">
                      {column.title.text && (
                        <Text
                          as="h2"
                          className="text-2xl font-extrabold mb-4 md:max-w-full max-w-[360px] font-sans"
                        >
                          {column?.title.text}
                        </Text>
                      )}
                      <Box
                        as="div"
                        className="[&>p]:text-body [&>p]:font-normal mb-6"
                      >{RenderHTML(column?.text?.text)}</Box>
                      {column?.button?.text && (
                        <Button className="text-brandWhite" asChild>
                          <Link
                            className="px-6 !text-body text-brandWhite"
                            href={column?.button.buttonLink?.url ?? "#"}
                            aria-label={
                              column?.button.ariaLabel || column.button.text
                            }
                            target={
                              column?.button.buttonLink?.attributes?.target ||
                              "_blank"
                            }
                          >
                            {column.button.text}
                          </Link>
                        </Button>
                      )}
                    </Box>
                  )}

                  {column?.image?.componentData?.image?.["repo:path"] && (
                    <Box className="flex justify-center items-center w-full ">
                      <ImageWrapper
                        alt={column.image.alt || "Grocery Image"}
                        width={700}
                        src={
                          AemHost +
                          column?.image?.componentData?.image?.["repo:path"]
                        }
                        height={540}
                        className="w-full rounded-xl max-h-[540] object-cover"
                      />
                    </Box>
                  )}
                </Box>
              );
            })}
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default GroceryDelivered;
