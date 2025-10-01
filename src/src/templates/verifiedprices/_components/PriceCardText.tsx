import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const PriceCard = (props: any) => {
  const offerCard = props?.props;
  return (
    <Box as="div" className=" pt-8 pb-12 bg-[--grey100">
      <SiteContainer>
        <Box as="div" className="w-full  lg:border-solid">
          <Box
            as="div"
            className="text-body  text-left lgs:text-center mt-0 mb-0"
          >
            <Box
              as="div"
              className="[&>p]:text-body [&>p>a]:text-brandSecondary  [&>p>a]:font-normal [&>p>a]:leading-normal [&>p>a]:underline [&>p>a]:py-[10px]  [&>p>a]:hover:no-underline"
            >{RenderHTML(offerCard?.text)}</Box>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default PriceCard;
