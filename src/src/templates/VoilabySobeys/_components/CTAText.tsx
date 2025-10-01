"use client";

import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { Box } from "@dxp-feed/ui";

export const CTAText = (props?: any) => {
  const CTAText = props?.props;

  return (
    <SiteContainer>
      <Box className="lg:py-12 py-6 flex flex-col items-center justify-center text-center md:gap-6 gap-4">
        <Box
          as="div"
          className="[&>p]:text-body [&>p>a]:!text-brandSecondary [&>p>a]:underline [&>p>a]:hover:no-underline"
        >
          {RenderHTML(CTAText?.text)}
        </Box>
      </Box>
    </SiteContainer>
  );
};
export default CTAText;
