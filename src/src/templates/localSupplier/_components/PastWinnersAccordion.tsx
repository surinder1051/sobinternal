"use client";
import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const PastWinnersAccordion: React.FC<any> = ({ props }) => {
  return (
    <Box as="section" className="past-winners-accordion pb-6 2md:pb-12">
      <SiteContainer>
        <Accordion>
          {props?.faqlist?.map((winner: any, index: any) => (
            <AccordionItem
              key={index + "key"}
              id={`item-${index}`}
              className="first:border-t last:!border-b"
            >
              {winner.label && (
                <AccordionHeader
                  id={`item-${index}`}
                  className="font-sans font-extrabold text-2xl pt-4 pb-4 !px-0"
                >
                  {/* <Text aria-label={winner.label}> */}
                  {winner.label}
                  {/* </Text> */}
                </AccordionHeader>
              )}
              <AccordionPanel
                id={`item-${index}`}
                className="accordion-panel [&>div]:px-0 [&>div]:pt-0"
              >
                <Box
                  as="div"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {Array.isArray(winner?.cardlist) &&
                    winner?.cardlist?.map((cardItem: any, i: any) => (
                      <Box as="div" key={i + "ww"} className="space-y-4 ">
                        <Text
                          as="h3"
                          className="font-sans font-extrabold text-xl"
                        >
                          {cardItem?.title}
                        </Text>
                        {cardItem?.carddescription && (
                          <Box
                            as="div"
                            className="[&>ul>li]:text-body [&>ul>li]:list-disc [&>ul>li]:list-outside [&>ul>li]:ml-4 [&>ul>li]:pl-1"
                          >
                            {RenderHTML(cardItem?.carddescription)}
                          </Box>
                        )}
                      </Box>
                    ))}
                </Box>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </SiteContainer>
    </Box>
  );
};

export default PastWinnersAccordion;
