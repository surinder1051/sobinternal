import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import Partner from "./Partner";
import { RenderHTML } from "@/helpers/ServerFuncytions";


const Accordion = ({ props }: any) => {

  return (
    <Box as="div" style={{backgroundColor: props?.themeBgColor}} className="p-6">
      <SiteContainer>
        {(props?.faqtitle || props?.description) && (
          <Box as="div" className="flex flex-col gap-4 pt-4 xl:pb-4 pb-0">
            {props?.faqtitle && <Text
              as="h1"
              className="font-sans text-2xl lg:max-w-full md:max-w-[570px] max-w-full "
            >
              {props?.faqtitle}
            </Text>}
            {props?.description && <Text
              as="p"
              className="text-base [&>p]:text-body"
            >{RenderHTML(props?.description)}</Text>}

          </Box>
        )}
      </SiteContainer>
      <Box>
        <Partner data={props} />
      </Box>
      <SiteContainer>
          <Box
              as="div"
              className="[&>p]:text-body [&>p>a]:text-brandSecondary [&>p>a:hover]:no-underline [&>p>a]:underline [&>p]:mb-4 [&>p:last-child]:mb-0 [&>h1]:mb-4 [&>h1]:text-3xl [&>h2]:text-2xl [&>h3]:text-xl [&>h2]:my-3 [&>h2>a]:text-brandPrimary [&>h2>a]:underline hover[&>h2>a]:no-underline [&>ul]:list-inside [&>ol]:mt-2 [&>ol]:pl-4 [&>ul]:list-disc [&>ol>li]:list-decimal [&>ul]:mt-2 [&>ul>li>a]:text-brandPrimary [&>ul>li>a]:underline hover:[&>ul>li>a]:no-underline  [&>ol>li>a]:text-brandPrimary [&>ol>li>a]:underline hover:[&>ol>li>a]:no-underline"
            >
            {RenderHTML(props?.bottomdescription)}
            </Box>
            </SiteContainer>
    </Box>
  );
};

export default Accordion;
