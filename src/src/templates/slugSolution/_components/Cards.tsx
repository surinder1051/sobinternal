"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { Button, Card } from "@dxp-feed/ui";

import Link from "next/link";
import { SiteContainer } from "@/components/Container";

const GlobalMarketCards = ({ props }: any) => {
  return (
    <SiteContainer>
      <Box as="div" className="md:mb-12 mb-6">
        <Box
          className={`flex justify-center items-center relative gap-6 flex-wrap`}
        >
          {props?.details?.map((card: any, index: any) => (
            <Card
              key={index + 1}
              className="relative p-6 sm:pb-[90px] shadow-[0_0_4px_0_rgba(0,0,0,0.25)] sm:mb-0 w-full sm:w-[calc(50%-18px)] lg:w-[calc(33%-18px)] xl:w-[calc(25%-18px)]"
            >
              <Text as="h2" className="text-xl pb-4 font-bold sm:min-h-[80px]">
                {card?.heading}
              </Text>
              <Box as="div">
                <Box
                  as="ul"
                  className="flex flex-col gap-4 pb-4 border-b-[1px] border-grey350"
                >
                  <Box as="li" className="flex gap-2 max-w-[230px]">
                    <Text as="span" className="demo-icon icon-map text-xl" />
                    <Text as="p" className="text-body">
                      {card?.locationDetails}
                    </Text>
                  </Box>
                  <Box as="li" className="flex gap-2 items-center ">
                    <Text
                      as="span"
                      className="demo-icon icon-phone text-[18px]"
                    />
                    <Text as="p" className="text-body">
                      <Text className="text-body text-brandBlack">
                        {card.phoneNumber}
                      </Text>
                    </Text>
                  </Box>
                </Box>
              </Box>
              <Box as="div" className="mt-4 sm:absolute sm:bottom-6">
                <Button asChild>
                  <Link
                    href={card?.link || ""}
                    target={card?.target}
                    aria-label={card?.linkAriaLabel || ""}
                    className="bg-brandSecondary border-brandSecondary hover:border-brandSecondary focus:border-brandSecondary hover:bg-brandSecondary
                focus:bg-brandSecondary hover:text-brandSecondary focus:text-brandSecondary !text-body px-6 py-[10px] rounded-full text-brandWhite"
                  >
                    {card?.linkTitle}
                  </Link>
                </Button>
              </Box>
            </Card>
          ))}
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default GlobalMarketCards;
