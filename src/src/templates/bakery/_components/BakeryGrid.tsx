import { Card, CardFooter, CardHeader } from "@dxp-feed/ui/Card";
import Link from "@/components/Link";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { Button } from "@dxp-feed/ui/Button";
import { SiteContainer } from "@/components/Container";
import { AemHost } from "@/utils/constant";

const BakeryGrid = ({ props }: any) => {
  return (
    <Box as="div" className="pb-6 md:pb-12">
      <SiteContainer className="flex flex-col lg:gap-8 gap-4 w-full mx-auto md:px-8 lgs:px-12">
        <Box className="grid gap-6 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-3">
          {Array.isArray(props?.multicards) &&
            props?.multicards.map((item: any, index: number) => (
              <Card
                className="!p-0 !border-[0px] flex flex-col justify-start items-stretch"
                key={index + "w"}
              >
                <Box as="div">
                  {item.image && (
                    <ImageWrapper
                      src={AemHost + item.image}
                      alt={item?.imagealt ? item?.imagealt : item?.heading}
                      className="mx-auto w-full md:h-auto h-[135px] object-cover"
                      width={464}
                      height={218}
                      tabIndex={0}
                    />
                  )}
                </Box>

                <Box
                  as="div"
                  className="contentouter p-[16px] lg:p-[24px] flex flex-col justify-between items-start h-full"
                >
                  <CardHeader className="border-none !p-0">
                    <Box as="div" className="text-xl font-sans mb-4">
                      <Text as="h2">{item.heading}</Text>
                    </Box>
                  </CardHeader>

                  <CardFooter className="!p-0 !border-t-0">
                    {Array.isArray(item.subLinks) &&
                      item.subLinks.length > 0 && (
                        <Box className="flex 2xs:gap-4 gap-1 items-end">
                          {Array.isArray(item.subLinks) &&
                            item.subLinks.map((cta: any, ctaIndex: number) => (
                              <Button
                                key={ctaIndex + "w"}
                                variant={
                                  cta.linkType === "themeBtn"
                                    ? "primary"
                                    : "outline"
                                }
                                className="font-normal !text-body py-[8.5px] px-6 w-full 2xs:w-auto"
                                asChild
                              >
                                <Link
                                  href={cta.link ?? "#"}
                                  aria-label={cta.ariaLabel ?? cta.linkTitle}
                                  className="!text-body px-6 py-[10px]"
                                  target={cta.target ?? "_self"}
                                >
                                  {cta.linkTitle ?? "Default Title"}
                                </Link>
                              </Button>
                            ))}
                        </Box>
                      )}
                  </CardFooter>
                </Box>
              </Card>
            ))}
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default BakeryGrid;
