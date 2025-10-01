"use client";
import React from "react";
import { SiteContainer } from "@/components/Container";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Box,
  Columns,
  Row,
} from "@dxp-feed/ui";
import { Text } from "@dxp-feed/ui/Text";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const FaqList = ({ props }: any) => {
  return (
    <>
      <SiteContainer>
        <Row>
          <Columns className="md:mb-8 mb-2 px-3">
            <Box as="div" className="mt-0 md:mt-[2px] 2lg:mt-6 mb-6">
              <Text
                as="h1"
                className="font-sans text-brandBlack text-3xl font-extrabold mb-4"
              >
                {props?.faqtitle}
              </Text>
              <Box as="div" className="text-body text-brandBlack font-normal">
                {props?.description}
              </Box>
            </Box>
            <Accordion defaultActiveKey={"item-0"} className="mb-4">
              {props?.faqlist.map((item: any, index: number) => (
                <AccordionItem
                  id={"item-" + index}
                  key={index + "ww"}
                  className="!border-b border-solid border-grey350"
                >
                  <AccordionHeader
                    id={`item-${index}`}
                    className="font-bold !px-0  !pb-4 text-base text-brandBlack pt-4 [&>span]:min-w-[13px] [&>span>.demo-icon]:text-brandSecondary"
                  >
                    {item?.label}
                  </AccordionHeader>
                  <AccordionPanel
                    id={`item-${index}`}
                    className="[&>div]:px-0 [&>div]:pt-0 [&>div]:text-body [&>div]:font-normal"
                  >
                    <Box
                      as="div"
                      className="[&>div]:px-0 [&>div]:pt-0 [&>div]:text-body [&>div]:font-normal [&>p>a]:text-brandSecondary [&>p>a:hover]:no-underline [&>p>a]:underline [&>ol>li>a]:text-brandSecondary [&>ol>li>a:hover]:no-underline [&>ol>li>a]:underline [&>ol]:list-inside [&>ol]:list-decimal [&>ol]:mt-3"
                    >
                      {RenderHTML(item?.description)}
                    </Box>
                  </AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </Columns>
        </Row>
      </SiteContainer>
    </>
  );
};

export default FaqList;
