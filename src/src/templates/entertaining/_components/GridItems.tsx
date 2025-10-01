"use client";
import React from "react";
import { SiteContainer } from "@/components/Container";
import {
  Box,
  Row,
  Columns,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  CardFooter,
} from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";

const renderColumn = (columnKey: string, columnData: any) => {
  if (
    !columnData ||
    !columnData[":items"] ||
    typeof columnData[":items"] !== "object"
  ) {
    return null;
  }


  return (
    <Columns key={columnKey} className="col-12 col-md-6">
      {Object.entries(columnData[":items"] || {}).map(
        ([cardKey, cardData]: [string, any]) => (
          <Card
            key={cardKey}
            className="shadow-none h-full !rounded-none flex flex-col"
          >
            <CardHeader className="flex items-center justify-center !border-[0px] !p-0 relative h-[380px] !rounded-none">
              <Box
                as="div"
                className="flex items-center justify-center w-full !rounded-none"
              >
                {cardData.image && (
                  <ImageWrapper
                    src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL || ""}${cardData.image}`}
                    alt={cardData.heading || "Card Image"}
                    width={708}
                    height={380}
                    className="flex-1 h-[380px] w-full object-cover !rounded-none"
                  />
                )}
              </Box>
            </CardHeader>

            <CardContent className="px-0 pb-0 pt-6 flex flex-col justify-between">
              {cardData.heading && (
                <CardTitle className="!text-brandBlack !text-xl font-sans mb-6 font-extrabold flex-1">
                  {cardData.heading}
                </CardTitle>
              )}
            </CardContent>

            <CardFooter className="mt-auto border-0 p-0">
              {Array.isArray(cardData.ctaList) &&
                cardData.ctaList
                  .filter((cta: any) => cta.link && cta.linkTitle)
                  .map((cta: any, index: number) => (
                    <Button
                      key={index}
                      asChild
                      variant="primary"
                      className="font-normal !text-body w-full 2xs:w-auto"
                    >
                      <Link
                        href={cta.link}
                        scroll={true}
                        target={cta.target}
                        aria-label={cta.ariaLabel || cta.linkTitle}
                        className="py-[9.5px] px-6 !text-body text-brandWhite"
                      >
                        {cta.linkTitle}
                      </Link>
                    </Button>
                  ))}
            </CardFooter>
          </Card>
        )
      )}
    </Columns>
  );
};


const GridItems = ({props}:any) => {
   const GridItems = props;

  if (!GridItems || typeof GridItems !== "object") return null;

  return (
    <Box as="div" className="pb-0 pt-6 lg:pt-12">
      <SiteContainer>
        <Box as="div" role="contentinfo">
          <Row className="gap-6 md:gap-0">
            {Object.entries(GridItems[":items"] || {}).map(([columnKey, columnData]) =>
              renderColumn(columnKey, columnData)
            )}
          </Row>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default GridItems;