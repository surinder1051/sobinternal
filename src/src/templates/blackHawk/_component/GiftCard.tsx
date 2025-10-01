import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
const GiftCard = () => {
  return (
    <Box as="div" className="pb-6 md:pb-12">
      <SiteContainer>
        <Box
          as="div"
          className="flex justify-center items-center gap-8 flex-col"
        >
          <Box
            as="div"
            className="w-full lg:max-w-[560px] mx-auto px-0 lgs:px-11 xl:px-0 [&>h1]:font-extrabold 
  [&>h1]:font-sans md:[&>h1]:text-3xl [&>h1]:text-2xl [&>h1]:text-center"
          >
            <Text as="h1">
            One For All Gift Card
            </Text>
          </Box>

          <Box as="div" className="m-auto">
          <ImageWrapper
                    src="/blackhawk/gift-card-image.jpg"
                    width={464}
                    height={218}
                    alt="Image"
                    className=""
                  />
          </Box>
        
       
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default GiftCard;
