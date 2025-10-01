import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import React from "react";

const BuyGiftCardsDesc = (props?: any) => {
  const BuyCardsDesc = props?.props;
  return (
    <Box>
      <SiteContainer>
        {BuyCardsDesc && (
          <Box className=" my-6 lg:my-12">
            <Text
              as="p"
              className="text-body"
            >{RenderHTML(BuyCardsDesc?.text)}</Text>
          </Box>
        )}
      </SiteContainer>
    </Box>
  );
};
export default BuyGiftCardsDesc;
