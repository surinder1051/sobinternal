import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const MidSection = ({ props }: any) => {
  return (
    <SiteContainer className="w-full">
      <Box
        className="mb-8 [&>p]:text-body [&>p]:text-brandBlack  [&>p>a]:text-brandSecondary  [&>p>a]:underline
        [&>h1]:text-3xl [&>h3]:text-body [&>h3]:font-bold [&>h1]:text-brandBlack [&>h1]:font-sans
        lg:[&>h1]:py-6 [&>h2]:mb-8 md:[&>h1]:pt-4 md:[&>h1]:pb-4 [&>h1]:pt-0 [&>h1]:font-extrabold [&>h2]:text-2xl
         [&>h2]:text-brandBlack  [&>h2]:font-extrabold  [&>h2]:mb-4"
      >
        {RenderHTML(props?.text)}
      </Box>
    </SiteContainer>
  );
};

export default MidSection;
