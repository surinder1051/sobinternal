import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { AemHost } from "@/utils/constant";
const Pricing = ({ props }: any) => {
  return (
    <SiteContainer>
      <Box className="lg:mt-12 mt-6">
        <Row className="flex flex-col md:flex-row gap-6 lg:gap-0">
          {props?.[":itemsOrder"].map((columnKey: string) => {
            const column = props?.[":items"]?.[columnKey];
            if (!column) return null;

            return (
              <Columns
                key={columnKey}
                className="col-12 md:col-6 flex w-full lg:w-1/2"
              >
                <Box className="h-full w-full">
                  {column[":itemsOrder"]?.map((imageKey: string) => {
                    const imageData = column[":items"]?.[imageKey];
                    if (!imageData) return null;

                    return (
                      <Box key={imageKey} className="w-full">
                        <Link
                          target={
                            imageData?.imageLink?.attributes?.target || "_self"
                          }
                          href={imageData?.imageLink?.url || "#"}
                        >
                          <ImageWrapper
                            src={AemHost + imageData?.src}
                            height={280}
                            width={708}
                            className="w-full h-auto object-cover rounded-xl"
                            alt={imageData?.alt || "Image"}
                          />
                        </Link>
                      </Box>
                    );
                  })}
                </Box>
              </Columns>
            );
          })}
        </Row>
      </Box>
    </SiteContainer>
  );
};

export default Pricing;
