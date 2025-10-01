"use client";
import React from "react";
import { SiteContainer } from "@/components/Container";
import {
  Box,
  Text,
  Row,
  Columns,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@dxp-feed/ui";
import { IconList } from "@/utils/types/aem";
import ImageWrapper from "@/components/ImageWrapper";
import { parseHtml } from "@/helpers/useCommonFunctions";

const EasyEntertaining = ({ props }:any) => {
  const IconCard = props
  const cleanedText =
    IconCard?.bottomdesc?.replace(/<\/?p>/gi, "")?.split(/<br\s*\/?>/gi) || [];
  return (
    <Box as="div" className="py-6 md:pb-12 lg:py-12">
      <SiteContainer>
        <Box as="div" role="contentinfo">
          <Box
            as="div"
            className="flex flex-col gap-3 lg:gap-4 text-center mb-4 lg:mb-8"
          >
            <Text as="h2" className="text-3xl font-sans">
              {IconCard?.heading}
            </Text>
            <Text as="p">{parseHtml(IconCard?.description)}</Text>
          </Box>
          <Row className="gap-4 md:gap-0">
            {IconCard?.iconslist && IconCard.iconslist.length > 0
              ? IconCard.iconslist.map((iconList: IconList, key:any) => (
                  <Columns
                    className="col-12 col-md-4"
                    key={iconList.description + key}
                  >
                    <Card className="bg-grey100 !rounded-xl h-full shadow-none p-8">
                      <CardHeader className="flex items-center justify-center !p-0 !border-[0px] relative">
                        <Box
                          as="div"
                          className="w-[105px] h-[105px] rounded-full flex items-center justify-center"
                        >
                          <ImageWrapper
                            src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL?.replace(/\/$/, "")}/${iconList?.image?.replace(/^\//, "")}`}
                            width={105}
                            height={105}
                            alt={iconList?.imagealt}
                            className={"rounded-full"}
                          />
                        </Box>
                      </CardHeader>
                      <CardContent className="p-0 mt-6">
                        <CardTitle className="!text-brandBlack !text-xl mb-2 font-sans font-extrabold text-center">
                          {iconList?.label}
                        </CardTitle>
                        <CardDescription className="!text-[14px] leading-[21px] !text-brandBlack text-center">
                          {parseHtml(iconList?.description)}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </Columns>
                ))
              : null}
          </Row>
          <Box as="div" className="mt-4 lg:mt-8 text-center">
            <Text
              as="h2"
              className="text-xl lg:text-xl text-grey950 mb-2 lg:mb-4 font-extrabold font-sans"
            >
              {IconCard?.bottomheading}
            </Text>
            <Text as="p" className="text-grey950 text-body">
              {cleanedText?.map((line:any, index:any) => (
                <React.Fragment key={index}>
                  {line}
                  <br />
                </React.Fragment>
              ))}
            </Text>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default EasyEntertaining;