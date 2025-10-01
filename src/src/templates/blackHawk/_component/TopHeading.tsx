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
            className="w-full xs:[&>h1]:max-w-[370px] md:[&>h1]:max-w-[450px] lg:[&>h1]:max-w-[560px] mx-auto px-0 lgs:px-11 xl:px-0 [&>h1]:font-extrabold 
  [&>h1]:font-sans md:[&>h1]:text-3xl [&>h1]:text-2xl [&>h1]:text-center [&>h1]:m-auto"
          >
            <Text as="h1">
            Wow! 1,000 Scene+™ Points for Every $100 Spent on Gift Cards!
            </Text>
          </Box>

          <Box
            as="div"
            className="[&>p]:text-body [&>p]:text-brandBlack [&>p]:text-center [&>p]:max-w-[890px] [&>p]:m-auto">
       
            <Text as="p">
            Looking for a gift that keeps on giving? Treat yourself to 1,000 Scene+™ points when you spend $100 on a One for All gift card*!
            With endless options for dining, shopping, entertainment, and more, this is a must-have card!
            </Text>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default TopHeading;
