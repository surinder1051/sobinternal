import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";

const ProudlyCardHeading = () => {
  return (
    <Box as="div" className="pt-6 lgs:pt-12">
      <SiteContainer>
        <Box
          as="div"
          className="flex justify-center items-center gap-4 flex-col"
        >
          <Box
            as="div"
            className="w-full xs:[&>h1]:max-w-full md:[&>h1]:max-w-[950px] lg:[&>h1]:max-w-[760px] mx-auto px-0 lgs:px-11 xl:px-0 [&>h1]:font-extrabold 
  [&>h1]:font-sans md:[&>h1]:text-3xl [&>h1]:text-2xl [&>h1]:text-center [&>h1]:m-auto">
            <Text as="h1">
            What Is the Difference Between "Made in Canada"
            and "Product of Canada"?*
            </Text>
          </Box>

          <Box
            as="div"
            className="[&>p]:text-body [&>p]:text-brandBlack [&>p]:text-center">
       
            <Text as="p">
            Curious about what “Made in Canada” and “Product of Canada” labels really mean? Here’s a simple guide to help you shop with confidence:
            </Text>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default ProudlyCardHeading;
