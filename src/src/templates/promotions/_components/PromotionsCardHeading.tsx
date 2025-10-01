import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";

const PromotionsCardHeading: React.FC = (props: any) => {
  const items = props?.props;
  return (
    <Box
    as="div"
    className="flex flex-row md:gap-[24px] gap-2 py-[24px] lgs:py-[32px]  mt-0 lgs:mt-[16px] justify-center items-center xl:max-w-full max-w-[540px] text-center mx-auto"
  >
    <Text as="h2" className="font-sans text-2xl text-brandBlack px-8 xs:px-0">{items?.heading}</Text>
  </Box>
  );
};


export default PromotionsCardHeading;
