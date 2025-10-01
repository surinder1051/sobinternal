import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";

const RulesHeading = () => {
  return (
    <Box as="div" className="pt-8 pb-[40px]">
      <SiteContainer>
        <Box
          as="div"
          className=""
        >
          <Box
            as="div"
            className="[&>h1]:font-extrabold 
  [&>h1]:font-sans [&>h1]:text-3xl  [&>h1]:text-left"
          >
            <Text as="h1" className="">
            Appendix A
            </Text>
          </Box>


        </Box>
      </SiteContainer>
    </Box>
  );
};

export default RulesHeading;
