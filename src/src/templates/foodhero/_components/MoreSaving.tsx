import React from "react";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const MoreSavings = ({ props }: any) => {
  if (!props || !props[":items"]) return null;
  const column1 = props[":items"]["column-1"]?.[":items"]?.text;
  const column2 = props[":items"]["column-2"]?.[":items"]?.image;
  const column =
    props[":items"]["column-2"]?.[":items"]?.image?.componentData?.image?.[
      "repo:path"
    ];

  return (
    <Box as="div" className="lgs:py-12 py-6">
      <SiteContainer>
        <Box as="div">
          <Row className="flex">
            {/* Left Column (Text Content) */}
            <Columns className="col-12 col-md-6 flex items-center">
              <Box
                as="div"
                className="lgs:py-[18px] pb-6 sm:py-0 flex flex-col gap-4 max-w-[668px]"
              >
                {column1 && (
                  <>
                    <Text
                      className="text-body text-brandBlack font-normal       sm:[&_p:nth-child(2)]:pr-12  
                      xl:[&_p:nth-child(2)]:pr-24 [&>h2]:text-2xl [&>h2]:text-brandBlack [&>h2]:font-sans [&>h2]:font-extrabold [&>h2]:mb-4 [&>p]:mb-5
                       last:[&_p]:mb-0"
                    >{RenderHTML(column1?.text)}</Text>
                  </>
                )}
              </Box>
            </Columns>

            {/* Right Column (Image) */}
            <Columns className="col-12 col-md-6 flex items-center justify-center min-h-full">
              <Box
                as="div"
                className="flex justify-center items-center flex-col h-full"
              >
                <Box as="div" className="relative self-center mx-auto">
                  {column2 && column && (
                    <ImageWrapper
                      src={AemHost + column}
                      height={350}
                      width={708}
                      className="mx-auto"
                      alt={
                        column2?.alt ||
                        "More Savings. Less Waste image of mobile screens"
                      }
                    />
                  )}
                </Box>
              </Box>
            </Columns>
          </Row>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default MoreSavings;
