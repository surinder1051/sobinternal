import { Box } from "@dxp-feed/ui/Box";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const TermCondition = ({ props }: any) => {
  const faqlist = props?.faqlist || [];
  return (
    <Box as="div" className="pb-6 md:pb-12">
      <SiteContainer>
        <Box
          as="div"
          className="[&>div:last-child]:border-b lg:[&>div:last-child]:border-none
         [&>div:last-child]:border-neutral-200"
        >
          <Accordion defaultActiveKey={"item-0"} className="flex flex-col">
            {Array.isArray(faqlist) &&
              faqlist.map((faq: any, index: number) => (
                <AccordionItem
                  key={index + "key"}
                  id={`item-${index}`}
                  className=""
                >
                  <AccordionHeader
                    id={`item-${index}`}
                    className="font-bold !pl-0 !pt-6 lg:!pt-8 !pb-4"
                  >
                    <Box
                      as="div"
                      className="[&>p]:text-body [&>p]:mb-6 [&>p>b]:font-bold"
                    >{RenderHTML(faq?.label)}</Box>
                  </AccordionHeader>
                  <AccordionPanel
                    id={`item-${index}`}
                    className="[&>div]:pl-0 [&>div]:pt-0 lg:[&>div]:pb-0 text-body"
                  >
                    <Box
                      as="div"
                      className="[&>p]:text-body [&>p]:mb-6 [&>p>b]:font-bold [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul>li]:list-disc [&>ul]:list-inside [&>ul]:pl-2 [&>ul]:pb-4"
                    >{RenderHTML(faq?.description)}</Box>
                  </AccordionPanel>
                </AccordionItem>
              ))}
          </Accordion>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default TermCondition;
