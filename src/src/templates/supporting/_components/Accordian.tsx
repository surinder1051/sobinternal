import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import Partner from "./Partner";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const Accordion = ({ props }: any) => {
  return (
    <>
      {" "}
      <SiteContainer>
        <Box
          as="div"
          className="flex flex-col gap-4 xl:pt-12 pt-6 xl:pb-8 pb-0"
        >
          <Text as="h2" className=" font-sans text-2xl lg:max-w-full md:max-w-[570px] max-w-full ">
            {props?.faqtitle}
          </Text>
          <Text
            as="p"
            className="text-base [&>p]:text-body"
          >{RenderHTML(props?.description)}</Text>
        </Box>
      </SiteContainer>
      <Box>
        <Partner data={props} />
      </Box>
    </>
  );
};

export default Accordion;
