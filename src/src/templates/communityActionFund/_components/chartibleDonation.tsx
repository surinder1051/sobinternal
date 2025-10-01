import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Separator } from "@dxp-feed/ui/Separator";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const ChartibleDonation = ({ props }: any) => {
  return (
    <SiteContainer className="[&>ul]:list-inside [&>ul]:list-disc">
      <Box as="div" className="flex text-left flex-col">
        {props?.heading && (
          <Text as="h2" className="2xs:text-2xl text-xl font-sans mb-4">
            {props?.heading}
          </Text>
        )}

        <Box
          as="div"
          className="[&>p]:text-body [&>ul>li]:text-body [&>p]:mb-4  [&>p:last-child]:mb-0 empty:[&>p]:hidden [&>ul]:pl-6 [&>ul]:list-outside [&>ul]:list-disc [&>ul]:mb-0  [&>a]:text-brandSecondary [&>a:hover]:underline"
        >{RenderHTML(props?.description)}</Box>
      </Box>
      <Separator className="border-grey350 lgs:my-12 my-6" />
    </SiteContainer>
  );
};

export default ChartibleDonation;
