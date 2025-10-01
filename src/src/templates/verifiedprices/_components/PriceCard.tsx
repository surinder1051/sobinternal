import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const PriceCard = (props: any) => {
  const offerCard = props?.props;
  return (
    <SiteContainer>
      <Box
        as="div"
        className="w-full border-none lg:border-b-[1px] border-grey300 lg:border-solid"
      >
        <Box
          as="div"
          className="text-body  text-left lgs:text-center mt-6 mb-0 lgs:my-8"
        >
          <Box
            as="div"
            className="text-left [&>p]:text-body [&>p>a]:text-brandSecondary [&>p>a]:font-normal [&>p>a]:leading-normal [&>p>a]:underline [&>p>a]:py-[10px]  [&>p>a]:hover:no-underline"
          >{RenderHTML(offerCard?.text)}</Box>
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default PriceCard;
