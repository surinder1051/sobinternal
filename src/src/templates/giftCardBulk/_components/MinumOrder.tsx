import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { AemHost } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import React from "react";

const MinumOrder = (props?: any) => {
  const minimumOrder = props?.props;
  const columnOne = minimumOrder?.[":items"]["column-1"][":items"];
  const columnTwo = minimumOrder?.[":items"]["column-2"][":items"]["image"];
  return (
    <SiteContainer>
      <Box>
        <Box className="grid grid-cols-1  lg:grid-cols-2 gap-6 mb-0 mt-6 lg:mt-12">
          {columnOne && (
            <Box>
              {columnOne?.title?.text && (
                <Text as="h2" className="mb-4 font-bold  font-sans text-2xl">
                  {columnOne?.title?.text}
                </Text>
              )}

              <Box as="div">
                <Box
                  as="div"
                  className="[&>span>ul]:list-disc  [&>span>ul]:list-inside [&>span>ul]:border-b-[1px] [&>span>ul]:border-grey350 [&>span>ul]:mb-4 [&>span>ul]:pb-4"
                >
                  <Text
                    className="text-body">{RenderHTML(columnOne?.text?.text)}</Text>
                </Box>
              </Box>

              <Box>
                <Text as="h2" className="mb-4 font-bold font-sans text-2xl">
                  {columnOne?.title_540061629?.text}
                </Text>
                <Box
                  as="div"
                  className="[&>p]:pb-4 [&>p]:font-normal [&>p]:text-body [&>ul]:list-disc [&>ul]:gap-2.5 [&>ul]:list-inside [&>ul]:flex [&>ul]:flex-col [&>ul>li]:gap-2.5 [&>ul>li]:flex [&>ul>li]:flex-wrap [&>ul>li]:items-center [&>ul]:mb-4  [&>ul>li>b>span]:rounded-full   text-body [&>ul>li>b>span]:bg-brandSecondary [&>ul>li>b>span]:text-brandWhite [&>ul>li>b>span]:w-9 [&>ul>li>b>span]:h-9  [&>ul>li>b>span]:flex  [&>ul>li>b>span]:justify-center  [&>ul>li>b>span]:items-center  [&>ul>li]:font-normal [&>ul>li>b>b>span]:bg-brandSecondary [&>ul>li>b>b>span]:text-brandWhite [&>ul>li>b>b>span]:w-9 [&>ul>li>b>b>span]:h-9  [&>ul>li>b>b>span]:flex  [&>ul>li>b>b>span]:justify-center  [&>ul>li>b>b>span]:items-center [&>ul>li>b>b>span]:rounded-full [&>ul>li>b>b>b>span]:bg-brandSecondary [&>ul>li>b>b>b>span]:text-brandWhite [&>ul>li>b>b>b>span]:w-9 [&>ul>li>b>b>b>span]:h-9  [&>ul>li>b>b>b>span]:flex  [&>ul>li>b>b>b>span]:justify-center  [&>ul>li>b>b>b>span]:items-center [&>ul>li>b>b>b>span]:rounded-full 
                [&>ul>li>b>b>b>b>span]:bg-brandSecondary [&>ul>li>b>b>b>b>span]:text-brandWhite [&>ul>li>b>b>b>b>span]:w-9 [&>ul>li>b>b>b>b>span]:h-9  [&>ul>li>b>b>b>b>span]:flex  [&>ul>li>b>b>b>b>span]:justify-center  [&>ul>li>b>b>b>b>span]:items-center [&>ul>li>b>b>b>b>span]:rounded-full [&>ul~p~ul]:!hidden [&>ul~p]:pb-0 [&>ul:last-child]:!hidden"
                >{RenderHTML(columnOne?.text_1983298387?.text)}</Box>
              </Box>
            </Box>
          )}

          {columnTwo && (
            <Box>
              <ImageWrapper
                src={AemHost + columnTwo?.src}
                alt={columnTwo?.alt}
                width={708}
                height={420}
                className="w-full h-full"
              />
            </Box>
          )}
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default MinumOrder;
