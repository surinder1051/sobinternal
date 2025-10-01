import React from "react";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import PageContainer from "@/components/Common/PageContainer";
import { Box } from "@dxp-feed/ui/Box";
import ScenePlusFeaturesMap from "@/templates/sceneplus/_components/ScenePlusFeaturesMap";
import { Text } from "@dxp-feed/ui/Text";

const ScenePlusFeatures = (props: any) => {
  const data = props?.props;
  return (
    <Box as="div" className="">
        <Text as="h1" className="sr-only">Scene Get to Groceries Faster</Text>
      <SiteContainer>
      <Text as="h1" className="sr-only">Scene Get to Groceries Faster</Text>
        <Box>
          <Row className="flex flex-wrap">
            <PageContainer
              componentMap={ScenePlusFeaturesMap}
              layout={data?.[":itemsOrder"]}
              props={data?.[":items"]}
            />
          </Row>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default ScenePlusFeatures;
