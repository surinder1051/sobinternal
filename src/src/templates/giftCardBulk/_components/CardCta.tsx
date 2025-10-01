import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import React from "react";

const CardCta = (props?: any) => {
  const ctaCardData = props?.props?.[":items"];
  if (!ctaCardData) return null;

  return (
    <Box>
      <SiteContainer>
        <Box className="grid grid-cols-1 2md:grid-cols-2 lg:grid-cols-2 gap-6 lg:mb-12 mb-6 mt-6 lg:mt-12">
          {Object.keys(ctaCardData).map((columnKey) => {
            const column =
              ctaCardData[columnKey]?.[":items"]?.["bscards"] ||
              ctaCardData[columnKey]?.[":items"]?.["bscards_copy"];
            return (
              <Box key={columnKey} className="card rounded-xl ">
                <Box
                  as="div"
                  className="p-6 2md:p-8 flex flex-col justify-between h-full"
                >
                  {column?.heading && (
                    <Text as="p" className="text-xl font-sans">
                      {column.heading}
                    </Text>
                  )}

                  {Array.isArray(column?.ctaList) &&
                    column.ctaList.length > 0 && (
                      <Box className="mt-6 flex gap-4">
                        {column.ctaList.map((button: any, key: number) => (
                          <Button
                            key={key + "key"}
                            variant={
                              button.linkType === "themeBtn"
                                ? "primary"
                                : "outline"
                            }
                            asChild
                          >
                            <Link
                              aria-label={button.ariaLabel || button.linkTitle}
                              target={button.target || "_self"}
                              href={button?.link || "#"}
                            >
                              {button.linkTitle || "Default Title"}
                            </Link>
                          </Button>
                        ))}
                      </Box>
                    )}
                </Box>
              </Box>
            );
          })}
        </Box>
      </SiteContainer>
    </Box>
  );
};
export default CardCta;
