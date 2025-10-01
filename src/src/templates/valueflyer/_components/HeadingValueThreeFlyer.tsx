import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const HeadingCenter = (props: any) => {
  const data = props?.props;
  return (
    <Box
      as="div"
      className="flex justify-center  items-center  gap-4 flex-col  pt-6 lgs:pt-12"
    >
      {data?.heading &&
        <Box
          as="div"
          className="w-full xs:max-w-[600px] md:max-w-[800px] lg:max-w-[1200px] mx-auto  px-6 lgs:px-11 xl:px-0"
        >
          <Text as="h2"  className="text-2xl font-bold font-sans text-center">
            {data?.heading}
          </Text>
        </Box>
      }
      {data?.description && (
        <Box
          as="div"
          className="text-body text-brandBlack text-center px-14 md:px-0"
        >{RenderHTML(data?.description)}</Box>
      )}
    </Box>
  );
};

export default HeadingCenter;
