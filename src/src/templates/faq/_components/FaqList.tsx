"use client";

import React from "react";
import { SiteContainer } from "@/components/Container";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Box,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbProvider,
  BreadcrumbSeparator,
  Columns,
  Row,
} from "@dxp-feed/ui";
import { Text } from "@dxp-feed/ui/Text";
import parse from "html-react-parser";
 
type FaqItem = {
  label: string;
  description: string;
};
 
export const extractImageAttributes = (htmlString: string, baseUrl: string) => {
  const imgTagMatch = htmlString.match(
    /<img[^>]+src="([^"]+)"(?:[^>]*alt="([^"]*)")?/
  );
  if (imgTagMatch) {
    return {
      src: `${baseUrl}${imgTagMatch[1]}`,
      alt: imgTagMatch[2] || "Image",
    };
  }
  return { src: null, alt: "" };
};
 
const generateId = (label: string) => {
  return `faq-${label
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "")}`;
};
 
const FaqList = () => {
  const BASE_URL = process.env.NEXT_PUBLIC_AEM_PATH_URL as string;
 
  const extractImageAttributes = (htmlString: string) => {
    const imgTagMatch = htmlString.match(
      /<img[^>]+src="([^"]+)"[^>]*alt="([^"]*)"/
    );
    
    let src = null;
    let alt = "";
    let cleanedDescription = htmlString;
 
    if (imgTagMatch) {
      src = `${BASE_URL}${imgTagMatch[1]}`;
      alt = imgTagMatch[2] || "Image";
      cleanedDescription = htmlString.replace(/<img[^>]*>/g, "");
    }
 
    return { src, alt, cleanedDescription };
  };
 
  const { faq, breadcrumps } = useAppSelector((state) => state?.faqSlice);
  const faqlist: FaqItem[] = faq?.faqlist ?? [];
 
  const defaultActiveKey =
    faqlist.length > 0 ? generateId(faqlist[0].label) : "";
 
  return (
    <SiteContainer>
      <Row>
        <Columns>
          <BreadcrumbProvider separator="/">
            <Breadcrumb className="py-4 w-full">
              <BreadcrumbList className="[&_li:>span]:underline [&_li:last-child>a]:font-bold [&_li:last-child>a]:no-underline">
                <BreadcrumbItem>
                  <BreadcrumbLink href={"/"}>
                    {breadcrumps?.items[0]?.title ?? "Home"}
                  </BreadcrumbLink>
                  <BreadcrumbSeparator />
                  <BreadcrumbLink href={"/entertaining"}>
                    {breadcrumps?.items[1]?.title ?? "Entertaining"}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <Text as="span" className="font-bold uppercase">
                    {breadcrumps?.items[2]?.title ?? "FAQ"}
                  </Text>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </BreadcrumbProvider>
        </Columns>
        <Columns className="md:mb-8 mb-2 px-3">
          <Box as="div" className="mt-0 md:mt-[2px] 2lg:mt-6 mb-6" role="main">
            <Text
              as="h1"
              className="font-sans text-brandBlack text-3xl font-extrabold mb-4"
            >
              {faq?.faqtitle}
            </Text>
            <Box as="div" className="text-body text-brandBlack font-normal">
              {parse(
                typeof faq?.description === "string" ? faq.description : ""
              )}
            </Box>
          </Box>
          <Accordion defaultActiveKey={`item-0`} multiplePanelOpen={false}>
            {faq?.faqlist.map((item: any, index: number) => {
              const { src, alt ,cleanedDescription} = extractImageAttributes(
                item?.description || ""
              );
              const itemId = generateId(item.label);
 
              return (
                <AccordionItem
                  key={itemId}
                  id={itemId}
                  className="mb-4 !border-b border-solid border-grey350"
                >
                  <AccordionHeader
                    id={itemId}
                    className="font-bold !px-0 !pt-0 !pb-4 text-base text-brandBlack [&>span]:min-w-[13px] [&>span>.demo-icon]:text-brandSecondary"
                  >
                    {item?.label}
                  </AccordionHeader>
                  <AccordionPanel
                    id={itemId}
                    className="[&>div]:px-0 [&>div]:pt-0 [&>div]:text-body [&>div]:font-normal"
                  >
                    <Text
                      as="p"
                     className="text-body text-grey950 font-normal mb-4 [&_a]:text-brandSecondary [&_a]:font-bold [&_a]:underline"
                    >
                       {parse(cleanedDescription)}
                    </Text>
                    {src && <img src={src} alt={alt} />}
                  </AccordionPanel>
                </AccordionItem>
              );
            })}
          </Accordion>
        </Columns>
      </Row>
    </SiteContainer>
  );
};
 
export default FaqList;