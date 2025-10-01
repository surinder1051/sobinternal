import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { Box, Row, Columns, Text } from "@dxp-feed/ui";
import parse from "html-react-parser";

export default function YourProfile({ sceneContent }: any) {
  return (
    <Box as="section">
      <SiteContainer>
        <Box className="bg-brandSecondary rounded-xl overflow-hidden">
          <Row>
            <Columns className="col-7 lgs:w-7/12 w-full flex items-center lgs:order-1 order-2">
              <Box className="lgs:py-[18px] lgs:px-[60px] p-8">
                <Text
                  as="h1"
                  className="2md:text-5xl text-3xl text-brandWhite font-sans"
                >
                  {sceneContent[0]?.title1}
                </Text>
              </Box>
            </Columns>
            <Columns className="col-5 lgs:w-5/12 w-full lgs:order-1 order-1">
              <Box className="relative lgs:min-h-60">
                <ImageWrapper
                  src={
                    process.env.NEXT_PUBLIC_AEM_PATH_URL +
                    sceneContent[0]?.image1?._dynamicUrl
                  }
                  alt="Your Scene+ Profile"
                  fill
                  className="lgs:min-h-[240px] md:min-h[315px] xs:min-h-[185px] min-h-full !relative"
                />
              </Box>
            </Columns>
          </Row>
        </Box>
      </SiteContainer>
    </Box>
  );
}
