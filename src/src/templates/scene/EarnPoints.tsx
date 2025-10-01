import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { Box, Row, Columns, Text, Button } from "@dxp-feed/ui";
import parse from "html-react-parser";


export default function EarnPoints({ sceneContent }: any) {
  return (
    <Box as="section" className="pb-12">
      <SiteContainer>
        <Box className="bg-brandBlack rounded-3xl overflow-hidden">
          <Row>
            <Columns className="col-4 lgs:w-4/12 w-full lgs:order-1 order-2 flex items-center">
              <Box className="lgs:py-6 lgs:px-[60px] p-6">
                <Text as="h2" className="text-3xl text-brandWhite font-sans mb-4">
                  {sceneContent[0]?.title2}
                </Text>
                <Text as="p" className="text-brandWhite lgs:mb-8 mb-6">
                  {parse(sceneContent[0]?.description?.html||"")}
                </Text>
                <Button
                  asChild
                  variant="secondary"
                  rounded="full"
                  aria-label={sceneContent[0]?.ctaText}
                  className="text-brandWhite hover:text-brandBlack focus:!text-brandBlack bg-brandBlack before:bg-brandWhite hover:border-brandWhite font-normal" 
                >
                  <Link
                    className="text-brandWhite !text-body px-6"
                    href={ sceneContent[0]?.ctaLink && sceneContent[0]?.ctaLink !== "#" ? sceneContent[0].ctaLink : "https://www.sceneplus.ca/"} 
                    aria-label={sceneContent[0]?.ctaText}>
                    {sceneContent[0]?.ctaText}
                  </Link>
                </Button>
              </Box>
            </Columns>
            <Columns className="col-8 lgs:w-8/12 w-full lgs:order-2 order-1 ">
              <ImageWrapper
                src={
                  process.env.NEXT_PUBLIC_AEM_PATH_URL +
                  sceneContent[0]?.image2?._dynamicUrl
                }
                alt="Your Scene+ Profile"
                fill
                className="lgs:min-h-[360px] md:min-h[278px] min-h-[288px] !relative"
              />
            </Columns>
          </Row>
        </Box>
      </SiteContainer>
    </Box>
  );
}
