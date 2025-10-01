import { Box } from "@dxp-feed/ui/Box";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@/components/Accordion";
import { Text } from "@dxp-feed/ui/Text";
import { AddFULLAEMURL } from "../../CommonFunctions" 
import { RenderHTML } from "@/helpers/ServerFuncytions";

const ArticleFaq = ({ faqs, title }: any) => {
  return (
    <>
      {(title || (Array.isArray(faqs) && faqs.length > 0)) && (
        <Box as="div" className="flex flex-col gap-6">
          {title && (
            <Text as="h3" className="text-2xl font-sans">
              {title}
            </Text>
          )}
          <Accordion defaultActiveKey={"item-0"} className="flex flex-col">
            {faqs?.map((item: any, index: number) => (
              <AccordionItem
                id={`item-${index}`}
                key={`ald${index}`}
                className="border-b-1 border-neutral-200"
              >
                <AccordionHeader
                  id={`item-${index}`}
                  className="font-bold !pl-0 md:!py-6 !py-4"
                >
                  {item?.question}
                </AccordionHeader>
                <AccordionPanel
                  id={`item-${index}`}
                  className="[&>div]:pl-0 text-body [&>div]:pt-0"
                >
                  <Text>{RenderHTML(AddFULLAEMURL(item?.answer))}</Text>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Box>
      )}
    </>
  );
};

export default ArticleFaq;
