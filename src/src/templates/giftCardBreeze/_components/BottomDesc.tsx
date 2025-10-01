import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";

import React from "react";

const BottomText: React.FC = (props?: any) => {
  const descdata = props?.props;
  return (
    <SiteContainer>
      {descdata && (
        <Box className="md:mb-12 mb-6">
          <Text
            as="p"
            className="[&>p]:text-body [&>p]:mb-6 [&>p:last-child]:mb-0 empty:[&>p]:hidden"
          >{RenderHTML( descdata?.text)}</Text>
        </Box>
      )}
    </SiteContainer>
  );
};

export default BottomText;
