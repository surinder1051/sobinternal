import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const ValueText = ({ props }: any) => {
  return (
    <SiteContainer>
      <Box as='div' className="md:pt-8 md:pb-12 py-6">
      <Text
        as="span"
        className="text-body"
      />
      {RenderHTML(props?.text)}
      </Box>
     
    </SiteContainer>
  );
};

export default ValueText;
