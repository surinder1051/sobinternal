import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";

const TopHeading = () => {
  return (
    <Box as="div" className="py-6 lgs:py-12">
      <SiteContainer>
        <Box
          as="div"
          className="flex justify-center items-center gap-4 flex-col"
        >
          <Box
            as="div"
            className="w-full mx-auto  [&>h1]:font-extrabold 
  [&>h1]:font-sans md:[&>h1]:text-3xl [&>h1]:text-2xl [&>h1]:text-center [&>h1]:m-auto"
          >
            <Text as="h1">
            Make Easter Unforgettable with Aussie Beef!
            </Text>
          </Box>

          <Box
            as="div"
            className="[&>p]:text-body [&>p]:text-brandBlack [&>p]:text-center [&>p]:m-auto">
       
            <Text as="p">
            This Easter, make your family feasts extra special with the taste of Aussie Beef! Grown in Australia and sustainably raised, Aussie Beef is consistently tender, juicy, and full of flavour. Whether it's for your Easter roast or meat for the grill, you can count on Aussie Beef to make your celebration delicious!
            </Text>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default TopHeading;
