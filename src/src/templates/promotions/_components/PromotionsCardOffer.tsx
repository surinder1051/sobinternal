import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const PromotionsCardOffer = (props: any) => {
  const itemsOrder = props?.props?.[":itemsOrder"];
  const items = props?.props?.[":items"];
  return (
    <SiteContainer>
      <Box
        as="div"
        className="custom-container-class grid grid-cols-1 xs:grid-cols-1 md:grid-cols-1 lg:grid-cols-1 2lg:grid-cols-4 gap-4 md:gap-6 w-full"
      >
        {Array?.isArray(itemsOrder) &&
          itemsOrder?.map((item: any, index: number) => {
            return <SingleCard item={items?.[item]} key={index + "w"} />;
          })}
      </Box>
    </SiteContainer>
  );
};

const SingleCard = (item: any) => {
  const itemsOrder = item["item"][":itemsOrder"];
  return (
    <>
      {itemsOrder?.map((i: any) => {
        const data = item?.item?.[":items"]?.[i];
        return (
          <Box
            as="div"
            key={data?.description}
            className="w-full md:w-3/10  flex xs:flex-row flex-col  p-6 pb-0 relative rounded-[12px]  2lg:h-[570px] 3xl:h-[540px] sm:h-auto  justify-between"
            style={{ backgroundColor: data?.themeBgColor }}
          >
            <Box
              as="div"
              className="relative 2lg:justify-start justify-center flex flex-col"
            >
              <Box as="div" className="2lg:h-[70px]">
                {data?.icon && (
                  <ImageWrapper
                    src={AemHost + data?.icon}
                    alt={data?.altText ?? "alt"}
                    height={48}
                    width={54}
                  />
                )}
              </Box>

              <Box
                as="div"
                className="mb-0 sm:mb-5 flex flex-col justify-start max-w-full 3xs:max-w-[300px] 2lg:max-w-full"
              >
                <Text
                  as="h3"
                  className="text-md xs:text-xl md:text-2xl font-bold font-sans leading-normal  text-brandWhite 5xl:pr-9"
                >
                  {data?.heading}
                </Text>
                <Text
                  as="div"
                  className="text-body text-brandWhite w-full mt-2 mb-6"
                >
                  {RenderHTML(data?.description)}
                </Text>
              </Box>
            </Box>
            <Box
              as="div"
              className="flex flex-row max-w-full md:max-w-[210px] 2lg:max-w-full  2lg:items-center sm:items-center justify-center 2lg:justify-center sm:justify-end w-full 2lg:absolute  sm:relative bottom-0 left-0 right-0"
            >
              <ImageWrapper
                src={AemHost + data?.image}
                alt={"secondaryAltText"}
                height={322}
                width={244}
                className="h-auto"
              />
            </Box>
          </Box>
        );
      })}
    </>
  );
};

export default PromotionsCardOffer;
