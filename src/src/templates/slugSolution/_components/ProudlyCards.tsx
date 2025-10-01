"use client";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Image from "next/image";
import { AemHost } from "@/utils/constant";
import { useEffect, useState } from "@/utils/hooks/reactUseCustomHooks";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import EmblaSlider from "@/components/EmblaSlider";
 
const gridLength: any = {
  "aemCol-6-6": 2,
  "aemCol-all-4": 3,
  "aemCol-all-3": 4,
  "aemCol-all-2": 5,
};
 
 
const ProudlyCards = ({ props }: any) => {
  const [screenSize, setScreenSize] = useState("mobile"); // 'mobile' | 'tablet' | 'desktop'
 
  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;
      if (width >= 1024) setScreenSize("desktop");
      else if (width >= 768) setScreenSize("tablet");
      else setScreenSize("mobile");
    };
 
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);
 
  // Determine columns count based on screen size
  let columnsStyle;
  if (screenSize === "mobile") {
    columnsStyle = "repeat(1, minmax(0, 1fr))";
  } else if (screenSize === "tablet") {
    columnsStyle = "repeat(2, minmax(0, 1fr))";
  } else {
    columnsStyle = `repeat(${gridLength[props?.columntype] || 1}, minmax(0, 1fr))`;
  }
 
  return (
    <Box as="div" className="my-3 lg:mt-3 lg:mb-6">
      <SiteContainer>
        {props?.isSlider ?  <EmblaSlider
            align="center"
            options={{ loop: false, align: "start", dragFree: true }}
            slidesPerView={{ base: 1.3, sm: 1.5, md: 2.5, lg: 3, xl: 3, xxl: 4 }}
            slidesToScroll={{
              base: 1,
            }}
            showControls={true}
            thumbnails={false}
            className="embla_ShopSlider embla_relatedArticle embla_slugslider"
          >
           {Array.isArray(props?.multicards) &&
            props?.multicards.map((card: any) => (
              <Box
                key={card?.id}
                className="card rounded-xl rounded-t-xl [&>div]:h-full h-full relative"
              >
                <Box
                  as="div"
                  className="py-6 flex flex-col text-left"
                >
                  {card?.image && (
                    <Image
                      src={AemHost + card?.image}
                      alt={card.imagealt || ""}
                      width={342}
                      height={182}
                      className="object-contain mb-3 mx-auto"
                    />
                  )}
                  <Box as="div" className="px-6">
                  {card?.heading && (
                    <Text
                      as="h2"
                      className="font-extrabold text-xl  3xs:text-2xl font-raleway mb-4 [&>ul]:list-decimal [&>ul>li]:text-body [&>a]:text-brandSecondary hover:[&>a]:no-underline [&>a]:underline"
                    >{RenderHTML(card?.heading)}</Text>
                  )}
                  {card?.description && (
                    <Box
                      as="div"
                      className="[&>p>br]:hidden [&>p]:text-body [&>h3]:text-xl [&>h3]:font-raleway [&>p]:text-brandBlack [&>p]:!py-0 lg:[&>p]:py-4 [&>ul]:list-disc [&>ul>li]:text-body [&>ul]:list-inside [&>ul]:mt-4"
                    >{RenderHTML(card?.description)}</Box>
                  )}
                  </Box>
                 
                </Box>
              </Box>
            ))}
          </EmblaSlider>
        : <Box as="div">
        <Box
          className={`grid grid-cols-1 md:grid-cols-5 gap-6`}
          style={{
            gridTemplateColumns: columnsStyle,
          }}
        >
          {Array.isArray(props?.multicards) &&
            props?.multicards.map((card: any) => (
              <Box
                key={card?.id}
                className="card rounded-xl rounded-t-xl [&>div]:h-full h-full relative"
              >
                <Box
                  as="div"
                  className="p-6 flex flex-col text-left"
                >
                  {card?.image && (
                    <Image
                      src={AemHost + card?.image}
                      alt={card.imagealt || ""}
                      width={269}
                      height={182}
                      className="object-contain mb-3 mx-auto"
                    />
                  )}
                  {card?.heading && (
                    <Text
                      as="h2"
                      className="font-extrabold text-xl  3xs:text-2xl font-raleway mb-4 [&>ul]:list-decimal [&>ul>li]:text-body [&>a]:text-brandSecondary hover:[&>a]:no-underline [&>a]:underline"
                    >{RenderHTML(card?.heading)}</Text>
                  )}
                  {card?.description && (
                    <Box
                      as="div"
                      className="[&>p>br]:hidden [&>p]:text-body [&>h3]:text-xl [&>h3]:font-raleway [&>p]:text-brandBlack [&>p]:!py-0 lg:[&>p]:py-4 [&>ul]:list-disc [&>ul>li]:text-body [&>ul]:list-inside [&>ul]:mt-4"
                    >{RenderHTML(card?.description)}</Box>
                  )}
                </Box>
              </Box>
            ))}
        </Box>
      </Box>}
      </SiteContainer>
    </Box>
  );
};
 
export default ProudlyCards;
 
 
