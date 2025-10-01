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
const VerifiedAccordian = (props: any) => {
  const termFAQ = props?.props;
  return (
    <Box as="div" className="bg-[--grey100">
      <SiteContainer>
        <Text as="h2" className="text-2xl font-sans text-left mb-4 md:mb-2">
          {termFAQ?.faqtitle}
        </Text>
        <Accordion defaultActiveKey={"item-0"} className="flex flex-col">
          {Array.isArray(termFAQ?.faqlist) &&
            termFAQ?.faqlist.map((faq: any, index: number) => (
              <AccordionItem
                key={index + "key"}
                id={`item-${index}`}
                className="border-b-1 border-neutral-200 last:!border-b-[1px] "
              >
                <AccordionHeader
                  id={`item-${index}`}
                  className="font-bold !pl-0  md:!py-6 !py-4"
                >
                  <Text
                    as="h3"
                    className="[&>p]:text-body [&>p]:mb-6 [&>p>b]:font-bold"
                  >{RenderHTML(faq?.label)}</Text>
                </AccordionHeader>
                <AccordionPanel
                  id={`item-${index}`}
                  className="[&>div]:pl-0 [&>div]:pt-0 text-body [&>div>div>p:last-child]:mb-0"
                >
                  <Box
                    as="div"
                    className="[&>p]:text-body [&>p]:mb-6 [&>p>b]:font-bold [&>ul]:list-disc [&>ul>li]:list-disc [&>ul]:list-inside [&>ul]:pl-2 [&>ul]:pb-4"
                  >{RenderHTML(faq?.description)}</Box>
                </AccordionPanel>
              </AccordionItem>
            ))}
        </Accordion>
        <Box
          as="div"
          className="[&>p]:text-body [&>p]:text-brandBlack lg:pt-8 md:pt-6 pt-4 text-left [&>p:last-child]:mb-0 [&>p>a]:text-brandSecondary [&>p>a]:underline  [&>p>a]:hover:no-underline"
        >{RenderHTML(termFAQ?.bottomdescription)}</Box>
      </SiteContainer>
    </Box>
  );
};

export default VerifiedAccordian;
