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

const PromotionFaq: React.FC = (props: any) => {
  const data = props?.props;
  return (
    <SiteContainer>
      <Box
        as="div"
        className="flex flex-col gap-6 pt-6 lgs:pt-12 py-6 lgs:py-12"
      >
        <Text as="h2" className="lg:text-2xl md:text-3xl text-2xl font-sans">
          {data?.faqtitle}
        </Text>
        <Accordion defaultActiveKey={"item-0"} className="flex flex-col">
          {data?.faqlist?.map((item: any, index: number) => (
            <AccordionItem
              id={"item-" + index}
              className="border-b-1 border-neutral-200 [&:last-child]:border-b-[1px] [&:last-child]:border-neutral-200"
              key={"item" + index}
            >
              <AccordionHeader
                id={"item-" + index}
                className="!font-bold !pl-0  !pt-4 md:!pt-4 md:!py-4 !py-4"
                aria-label={item?.label}
              >
                {item?.label}
              </AccordionHeader>
              <AccordionPanel
                id={"item-" + index}
                className="[&>div]:pl-0 [&>div]:pt-0 [&>div>p>ol]:mt-4 text-body [&>div>p>p>a]:text-brandSecondary [&>div>p>p>a]:underline [&>div>p>p>a:hover]:no-underline [&>div>p>ol]:list-inside [&>div>p>ol]:list-[number] [&>div>p>ol>br]:hidden [&>div>p>ol>li]:mb-2"
              >
                <Text as="p">{RenderHTML(item?.description)}</Text>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </Box>
    </SiteContainer>
  );
};

export default PromotionFaq;
