"use client";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import Link from "@/components/Link";
import React from "react";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const SupplierDiversity: React.FC<any> = ({ props }) => {
  return (
    <SiteContainer>
      <Box
        as="div"
        className="grid xl:grid-cols-2 items-center gap-6 lgs:gap-12"
      >
        <Box as="div" className="rounded-lg overflow-hidden">
          <Box as="div" className="relative">
            {props?.[":items"]?.["column-1"]?.[":items"]?.image?.src && (
              <ImageWrapper
                src={
                  AemHost +
                  props?.[":items"]?.["column-1"]?.[":items"]?.image?.src
                }
                alt={`video banner`}
                width={1920}
                height={460}
                className="w-full h-auto object-cover rounded-r-[12px]"
              />
            )}
          </Box>
        </Box>

        <Box as="div" className="space-y-4">
          <Box
            as="div"
            className=" text-brandBlack [&>p]:text-body [&>p]:font-normal [&>p]:mb-4 [&>h3]:text-brandBlack [&>h3]:font-sans [&>h3]:mb-4 [&>h3]:font-extrabold [&>h3]:text-2xl [&>p>br]:hidden"
          >
            {RenderHTML(
              props?.[":items"]?.["column-2"]?.[":items"]?.text?.text
            )}
          </Box>
          <Box
            as="div"
            className="text-body font-normal text-brandBlack space-y-4"
          >
            <Box
              as="div"
              className="flex justify-center md:justify-between gap-5 items-center flex-wrap md:flex-nowrap"
            >
              {props?.[":items"]?.["column-2"]?.[
                ":items"
              ]?.logoimages?.logoimages?.map((item: any, index: any) => (
                <div key={index + "ww"} className="md:flex-1 relative">
                  {item?.image && (
                    <ImageWrapper
                      src={AemHost + item.image}
                      alt={item.imagealt}
                      width={120}
                      height={60}
                      className="w-full h-auto object-cover"
                    />
                  )}
                  {item?.link && (
                    <Link
                      href={item?.link}
                      aria-label={item?.linkTitle || item.imagealt}
                      className="absolute top-0 left-0 w-full h-full"
                      target={item?.target || "_blank"}
                    ></Link>
                  )}
                </div>
              ))}
            </Box>
            <Box
              as="div"
              className="[&>p>a]:underline [&>p]:text-brandBlack [&>p]:font-normal
                       [&>p>a]:hover:no-underline [&>p>a]:text-brandSecondary [&>p>br]:hidden md:[&>p>br]:block"
            >
              {RenderHTML(
                props?.[":items"]?.["column-2"]?.[":items"]?.text_724113642
                  ?.text
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default SupplierDiversity;
