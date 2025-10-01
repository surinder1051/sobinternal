import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const RichText = ({ props }: any) => {
  return (
    <SiteContainer className="w-full">
      <Box
        className="flex flex-col [&>p]:text-body [&>p]:text-brandBlack  [&>p>a]:text-brandSecondary  [&>p>a]:underline
       [&>h1]:text-2xl  xs:[&>h1]:text-3xl [&>h1]:text-brandBlack [&>h1]:font-sans
        lg:[&>h1]:py-6 lg:[&>h1]:pt-4 [&>h1]:pb-4 [&>h1]:pt-0 [&>h1]:font-extrabold  [&>h2]:text-xl xs:[&>h2]:text-2xl
         [&>h2]:text-brandBlack  [&>h2]:font-extrabold [&>h2]:font-sans
         [&>h2]:mb-6"
      >
        {RenderHTML(props?.text)}
      </Box>
    </SiteContainer>
  );
};

export default RichText;
