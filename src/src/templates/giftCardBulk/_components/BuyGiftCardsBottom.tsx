import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const BuyGiftCards = ({ props }: any) => {
  return (
    <>
      {props?.multicards && (
        <SiteContainer>
          <Box className="grid grid-cols-1 2md:grid-cols-2 lg:grid-cols-3 gap-6 mb-0 mt-6">
            {props?.multicards &&
              props?.multicards.map((value?: any, key?: number) => {
                return (
                  <Box key={key} className="card rounded-xl">
                    <Box as="div" className="p-6 xl:p-8">
                      {value?.heading && (
                        <Text
                          as="h3"
                          className="font-bold font-sans text-2xl xl:text-2xl 2lg:text-xl"
                        >
                          {value.heading}
                        </Text>
                      )}
                      {value?.description && (
                        <Text
                          as="p"
                          className="[&>p]:text-body pt-4"
                        >{RenderHTML(value?.description)}</Text>
                      )}
                    </Box>
                  </Box>
                );
              })}
          </Box>
        </SiteContainer>
      )}
    </>
  );
};

export default BuyGiftCards;
