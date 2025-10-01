"use client";

import { SiteContainer } from "@/components/Container";
import { Box, Button, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import { RenderHTML } from "@/helpers/ServerFuncytions";

export const SecHeading = (props?: any) => {
  const SecHeading = props?.props;
  return (
    <SiteContainer>
      <Box className="lg:pt-12 pt-6 flex flex-col items-center justify-center text-center md:gap-6 gap-4 mb-6">
        <Text as="h2" className="font-sans text-2xl text-brandBlack">
          {SecHeading?.heading}
        </Text>
        <Box
          as="div"
          className="[&_p]:text-body"
        >{RenderHTML(SecHeading?.description)}</Box>
        <Button className="text-brandWhite max-w-max px-6" asChild>
          <Link
            className="max-w-max mx-auto px-6  !text-body text-brandWhite"
            href={SecHeading?.ctalink ?? "#"}
            aria-label={SecHeading?.ctaAriaLabel || SecHeading?.ctatext}
            target={SecHeading?.ctatarget || "_blank"}
          >
            {SecHeading?.ctatext}
          </Link>
        </Button>
      </Box>
    </SiteContainer>
  );
};

export default SecHeading;
