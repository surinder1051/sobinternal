import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";

const TopHeading = () => {
  return (
    <Box as="div" className="pt-6 lgs:pt-12">
      <SiteContainer>
        <Box
          as="div"
          className="flex justify-center items-center gap-4 flex-col"
        >
          <Box
            as="div"
            className="w-full  mx-auto px-0 lgs:px-11 xl:px-0 [&>h1]:font-extrabold 
  [&>h1]:font-sans md:[&>h1]:text-3xl [&>h1]:text-2xl [&>h1]:text-center [&>h1]:m-auto"
          >
            <Text as="h1">
            Proudly Supporting Canada Since 1907
            </Text>
          </Box>

          <Box
            as="div"
            className="[&>p]:text-body [&>p]:text-brandBlack [&>p]:text-center">
       
            <Text as="p">
            As Canada’s original grocer, starting as a small business in 1907, we take pride in our deep-rooted commitment to supporting local communities. From our neighbourhood stores to the farmers, ranchers,
fisheries and manufacturers we source from, we’re dedicated to delivering fresh, quality Canadian products to you.
            </Text>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default TopHeading;
