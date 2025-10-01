import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
const SectionHeading = ({ props }: any) => {
  return (
    <SiteContainer>
      {props?.heading && (
        <Box
          as="div"
          className="pt-6 pb-6 md:py-6 lgs:pt-12 border-grey350 lgs:pb-8 border-t-[1px]"
        >
          <Text
            as="h1"
            className={`text-xl 4xs:text-2xl font-bold  max-w-[100%] sm:max-w-[80%] md:max-w-full font-sans ${props?.headingalignment === "text-left" ? "text-left" : props?.headingalignment === "text-right" ? "text-right" : "text-center"}`}
          >
            {props?.heading}
          </Text>
        </Box>
      )}
    </SiteContainer>
  );
};

export default SectionHeading;
