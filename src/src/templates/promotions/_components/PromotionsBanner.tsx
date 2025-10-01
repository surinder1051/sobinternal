"use client"
import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { AemHost } from "@/utils/constant";
import Link from "@/components/Link";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { addDataLayer } from "@/helpers/dataLayer";

const PromotionBanner = (props: any) => {
  const data = props?.props;
  return (
    <Box
      as="div"
      style={{
        backgroundImage: `url('${AemHost + data?.bgimage}')`,
        backgroundColor: data?.themeBgColor,
      }}
    >
      <SiteContainer>
        <Box
          as="div"
          className="custom-container-class flex xl:flex-row md:flex-row sm:flex-row relative"
        >
          <Box
            as="div"
            className=" xl:w-[calc(100%-576px)] w-[calc(100%-70px)] 3xs:w-[calc(100%-70px)] 2xs:w-[calc(100%-100px)]  sm:w-[calc(100%-300px)] md:w-[calc(100%-250px)]  2md:w-[calc(100%-160px)] lg:w-[calc(100%-400px)] flex flex-col items-center justify-center"
          >
            <Text
              as="h1"
              className="font-sans text-sm 4xs:text-md 3xs:text-lg 2xs:text-xl  xs:text-xl  sm:text-3xl md:text-3xl 2md:text-4xl lg:text-5xl 2xl:text-6xl font-bold text-brandWhite py-7 pb-0"
            >
              {data?.title}
            </Text>
            <Text
              as="p"
              className=" md:[&>p]:text-base text-sm md:text-base text-brandWhite w-full sm:my-4 my-2 lgs:mb-6"
            >
              {RenderHTML(data?.description)}
            </Text>
            <Box
              as="div"
              className="w-full flex flex-row justify-start xs:gap-3 gap-1 pb-8"
            >
              {Array?.isArray(data?.appimagelist) &&
                data?.appimagelist?.map((item: any, index: number) => (
                  <Link
                    href={item?.link}
                    key={index + "ww"}
                    className="rounded-[0px]"
                    aria-label={item?.ariaLabel}
                    target={item?.target}
                    onClick={()=>{
                      addDataLayer({
                          event: "app_downloads",
                          click_text: index == 0 ? "iOS": "Android",
                          click_url: item?.link || "default",
                          section: "Banner",
                          page_title: document.title
                        });
                    }}
                  >
                    <ImageWrapper
                      src={AemHost + item?.image}
                      alt={item?.imagealt}
                      height={36}
                      width={108}
                      className="sm:!w-auto xs:w-[108px] xs:h-[42px] w-[80px] h-[25px]"
                     />
                  </Link>
                ))}
            </Box>
          </Box>
          <Box
            as="div"
            className="xl:w-[496px] 2md:w-[335px] flex flex-col items-end justify-end"
          >
            <ImageWrapper
              src={AemHost + data?.image}
              alt="Banana Image"
              height={300}
              width={496}
              className=" xl:relative absolute w-[100px] 3xs:w-[120px] 2xs:w-[120px] xs:w-[180px] sm:w-[260px]  lg:w-[350px] 2md:w-[260px] bottom-0 right-0"
            />
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default PromotionBanner;
