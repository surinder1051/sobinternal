import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";

const RoastContent = () => {
  const { layout: data } = useAppSelector(
    (state) => state.getRoastCalculatorLayoutSlice
  );
  return (
    <SiteContainer>
      <Box as="div" className="lg:mb-6 mb-4">
        <Text
          as="h2"
          className=" text-3xl lg:pb-6 pb-4 order-2 md:order-1 w-full font-sans"
        >
          {data?.heading}
        </Text>
        <Text
          as="p"
          className="text-grey900 text-body font-normal"
        >{RenderHTML( data?.description)}</Text>
      </Box>
    </SiteContainer>
  );
};
export default RoastContent;
