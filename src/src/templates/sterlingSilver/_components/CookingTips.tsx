import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const CookingTips = ({ props }: any) => {
  return (
    <Box as="div" className="mb-6 lgs:mb-12">
      <SiteContainer className="w-full mx-auto">
        <Box
          as="div"
          className="mx-auto bg-brandWhite rounded-2xl p-4 xs:p-6 border border-grey350"
        >
          <Text
            as="h2"
            className="text-2xl sm:text-3xl font-sans text-center mb-4"
          >
            {props?.heading}
          </Text>

          <Box
            as="div"
            className="[&>ul>li>h3]:text-xl   [&>h2]:text-2xl sm:[&>h2]:text-3xl [&>ul>li>h3]:font-sans [&>ul>li>h3]:font-extrabold  [&>h2]:text-center [&>h2]:mb-4 [&>ul]:ml-4 xs:[&>ul]:ml-6  md:[&>ul]:ml-8 [&>ul>li>ul>li]:list-disc [&>ul>li>ul>li]:text-body  [&>ul>li>ul]:pl-4  [&>ul>li>ul]:mt-2 [&>ul>li]:list-disc [&>ul>li:last-child]:mb-0 [&>ul>li]:mb-4 [&>p]:text-brandBlack [&>p]:mt-[5px] [&>ul>li]:pl-2 [&>ul>li>h3]:font-raleway [&>ul>li>p]:text-body [&>ul>li>p]:text-brandBlack [&>ul>li>p]:mt-[5px]"
          >
            {RenderHTML(props?.description)}
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default CookingTips;
