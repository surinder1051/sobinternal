import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
const ContentList = (props?: any) => {
  const contentList = props?.props;
  return (
    <SiteContainer>
      {contentList && (
        <Box className="md:mb-12 mb-6">
          <Box
            as="div"
            className="[&>p]:text-body [&>p]:mb-6"
          >{RenderHTML( contentList?.text)}</Box>
        </Box>
      )}
    </SiteContainer>
  );
};

export default ContentList;
