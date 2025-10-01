import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const Sponsorship = ({ props }: any) => {
  return (
    <SiteContainer className="pb-12 [&>ul]:list-inside [&>ul]:list-disc">
      <Box as="div" className="flex text-left flex-col">
        {props?.heading && (
          <Text as="h2" className="2xs:text-2xl text-xl font-sans mb-4">
            {props?.heading}
          </Text>
        )}
        <Box
          as="div"
          className="[&>p]:text-body [&>ul>li]:text-body [&>p]:mb-4  [&>p:last-child]:mb-0 empty:[&>p]:hidden [&>ul]:list-inside [&>ul]:list-disc [&>ul]:mb-4 
        [&>p>a]:underline [&>p>a]:hover:no-underline [&>p>a]:text-brandSecondary"
        >{RenderHTML(props?.description)}</Box>
      </Box>
    </SiteContainer>
  );
};

export default Sponsorship;
