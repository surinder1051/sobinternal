import { Box } from "@dxp-feed/ui/Box";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";
import { Text } from "@dxp-feed/ui/Text";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const Accordian = (props: any) => {
  const tfaFAQ = props?.props;
  return (
    <Box as="div" className="md:mb-12 mb-6">
      <SiteContainer>
        <Text
          as="h2"
          className="text-2xl font-sans text-left  mt-6 mb-4 md:mb-2"
        >
          {tfaFAQ?.faqtitle}
        </Text>
        <Box
          as="div"
          className="[&>p]:text-body [&>p]:text-brandBlack  text-left [&>p:last-child]:mb-0 [&>p>a]:text-brandSecondary [&>p>a]:underline  [&>p>a]:hover:no-underline"
        >
          {RenderHTML(tfaFAQ?.description)}
        </Box>
        <Accordion defaultActiveKey={"item-0"} className="flex flex-col">
          {Array.isArray(tfaFAQ?.faqlist) &&
            tfaFAQ?.faqlist.map((faq: any, index: number) => (
              <AccordionItem
                key={index + "key"}
                id={`item-${index}`}
                className="border-b-1 border-grey350 last:!border-b-[1px] "
              >
                <AccordionHeader
                  id={`item-${index}`}
                  className="font-bold !pl-0  md:!py-4 !py-4"
                >
                  <Text
                    as="h3"
                    className="[&>p]:text-body [&>p]:mb-6 [&>p>b]:font-bold"
                  >
                    {RenderHTML(faq?.label)}
                  </Text>
                </AccordionHeader>
                <AccordionPanel
                  id={`item-${index}`}
                  className="[&>div]:pl-0 [&>div]:pt-0 text-body [&>div>div>p:last-child]:mb-0"
                >
                  <Box
                    as="div"
                    className="[&>p]:text-body [&>p]:mb-6 [&>p>b]:font-bold [&>ul]:list-disc [&>ul>li]:list-disc [&>ul]:list-inside [&>ul]:pl-2 [&>ul]:pb-4"
                  >
                    {RenderHTML(faq?.description)}
                  </Box>
                </AccordionPanel>
              </AccordionItem>
            ))}
        </Accordion>
      </SiteContainer>
    </Box>
  );
};

export default Accordian;
