import { Box } from "@dxp-feed/ui/Box";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";
import { SiteContainer } from "@/components/Container";
import PartnerCardBlock from "./PartnerCard";
import { AemHost } from "@/utils/constant";
import { Text } from "@dxp-feed/ui/Text";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const Partner = ({ data }: any) => {
  return (
    <SiteContainer>
      <Box as="div" className="flex flex-col gap-6 pb-12">
        <Accordion defaultActiveKey={"item-0"} className="flex flex-col">
          {data?.faqlist.map((item: any, index: number) => (
            <AccordionItem
              id={"item-" + index}
              key={index + "ww"}
              className=" lg:!border-b-1 lg:!border-neutral-200 !border-b"
            >
              <AccordionHeader
                id={"item-" + index}
                className="font-bold !pl-0 !py-4 lg:!py-4"
                aria-label={item?.label}
              >
                {item?.label}
              </AccordionHeader>
              {
                <AccordionPanel
                  id={"item-" + index}
                  className="[&>div]:pl-0 [&>div]:pt-0 text-body "
                >
                  <Box
                    as="div"
                    className={
                      item?.subLinks?.length > 0
                        ? "grid xl:grid-cols-3 md:grid-cols-2 [&_a_img]:h-auto [&_img]:object-cover [&_img]:h-[242px]  [&_img]:sm:h-auto [&_img]:md:h-[200px] [&_img]:lg:h-[260px] grid-cols-1 justify-between gap-6 lg:pb-4 ml-1"
                        : "inline-block"
                    }
                  >
                    {Array?.isArray(item?.subLinks) &&
                    item?.subLinks.length > 0 ? (
                      item?.subLinks.map((partner: any, index: number) => (
                        <PartnerCardBlock
                          key={index + "ww"} // Add key for efficient rendering
                          imagesrc={AemHost + partner?.image}
                          imagealt={partner.imagealt || partner?.label}
                          imgHeight={464}
                          imgWidth={264}
                          name={partner?.label}
                          nameUrl={partner?.link}
                          target={partner?.target}
                          description={partner?.description}
                          btntext={partner?.linkTitle}
                          btnurl={partner?.link1}
                          btnimg={AemHost + partner?.icon}
                        />
                      ))
                    ) : (
                      <Text as="p" className="text-body text-brandBlack mb-4">
                        {RenderHTML(item?.description)}
                      </Text>
                    )}
                  </Box>
                </AccordionPanel>
              }
            </AccordionItem>
          ))}
        </Accordion>
      </Box>
    </SiteContainer>
  );
};

export default Partner;
