"use client";

import React, { useState } from "react";
import { Tabs, Tab, TabPanel } from "@dxp-feed/ui/Tabs";
import { Box, Text } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const AwardWinners: React.FC<any> = ({ props }) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => setIsOpen(!isOpen);
  const [activeTab, setActiveTab] = useState(0);

  const handleTabSelect = (index: number) => {
    setActiveTab(index);
    setIsOpen(false);
  };

  return (
    <Box as="section" className="py-6 lgs:py-12">
      <SiteContainer>
        <Text
          as="h2"
          className="font-sans text-3xl font-bold text-brandBlack text-center mb-6 md:mb-4 lg:mb-8"
        >
          {props?.title}
        </Text>
        <Tabs>
          <Box as="div" className="2md:flex items-start">
            {/* for Mobile  */}
            <Box as="div" className="relative 2md:hidden">
              <Box as="div" className="mb-2 space-y-2">
                <Text as="h3" className="font-sans text-xl font-bold">
                  {props?.subtitle}
                </Text>
              </Box>

              <button
                onClick={toggleDropdown}
                aria-label={props?.list?.[activeTab]?.label}
                className="inline-flex justify-between items-center w-full rounded-md border border-gray-300 focus:border-[--brandSecondary] px-4 py-3 min-h-[58px] bg-brandWhite text-base text-brandBlack"
              >
                {props?.list?.[activeTab]?.label}
                <span
                  className={`icon-down-arrow text-[10px] transform transition-transform duration-300 absolute right-4 ${isOpen ? "rotate-180" : "rotate-0"}`}
                ></span>
              </button>

              {isOpen && (
                <Box
                  as="div"
                  className="origin-top-right absolute right-0 mt-2 w-full z-40 rounded-md shadow-lg bg-brandWhite ring-1 ring-grey350 ring-opacity-5 focus:outline-none overflow-x-hidden overflow-y-auto max-h-[300px]"
                >
                  {Array?.isArray(props?.list) &&
                    props?.list?.map((tab: any, index: any) => (
                      <Tab
                        key={index + "ww"}
                        index={index}
                        label={tab.label}
                        onClick={() => handleTabSelect(index)}
                        className="relative bg-[--gray] !text-brandSecondary text-body font-normal !px-4 !py-3 aria-selected:bg-brandWhite border border-b-0 last:border-b border-grey350 aria-selected:!text-brandBlack"
                      />
                    ))}
                </Box>
              )}
            </Box>

            {/* for Desktop  */}
            <Box
              as="div"
              className="tab-list 2md:w-[208px] lg:w-[244px] shrink-0 hidden 2md:block"
              role="tablist"
            >
              <Box as="div" className="mb-6 space-y-2 pr-5">
                <Text as="h3" className="font-sans text-xl font-bold">
                  {props?.subtitle}
                </Text>
                {props?.description && (
                  <Text as="p" className="text-body hidden 2md:block">
                    {RenderHTML(props?.description)}
                  </Text>
                )}
              </Box>
              {Array?.isArray(props?.list) &&
                props?.list?.map((tab: any, index: any) => (
                  <Tab
                    key={index + "ww"}
                    index={index}
                    label={tab.label}
                    className='relative !bg-[--gray] !text-brandSecondary text-body font-normal !px-6 !py-3 aria-selected:!bg-brandWhite aria-selected:!text-brandBlack border 2md:border-r-0 border-b-0 last:border-b border-grey350 aria-selected:before:content-none 2md:aria-selected:before:content-[""] aria-selected:before:absolute aria-selected:before:h-full aria-selected:before:bg-brandSecondary aria-selected:before:w-1 aria-selected:before:h-full aria-selected:before:top-0  aria-selected:before:left-0 aria-selected:after:content-none 2md:aria-selected:after:content-[""] aria-selected:after:absolute aria-selected:after:h-full aria-selected:after:bg-brandWhite aria-selected:after:w-1 aria-selected:after:h-full aria-selected:after:top-0  aria-selected:after:left-full'
                  />
                ))}
            </Box>

            <Box as="div" className="w-full">
              {Array?.isArray(props?.list) &&
                props?.list?.map((tab: any, index: any) => (
                  <TabPanel
                    key={index + "ww"}
                    index={index}
                    className="w-full 2md:min-h-[728px] 2md:p-6 lg:p-12 2md:border border-grey350 mt-6 2md:mt-0"
                  >
                    <Box
                      as="div"
                      className="grid grid-cols-1 sm:grid-cols-2 2lg:grid-cols-3 gap-6"
                    >
                      {Array.isArray(tab?.subLinks) &&
                        tab?.subLinks?.map((award: any, childIndex: any) => (
                          <Box
                            as="div"
                            key={childIndex + "ww"}
                            className="flex flex-col rounded-xl overflow-hidden shadow-md bg-brandWhite"
                          >
                            <Box
                              as="div"
                              className="shrink-0 relative w-full h-[242px] 2md:h-[182px]"
                            >
                              {award?.image && (
                                <ImageWrapper
                                  src={AemHost + award?.image}
                                  alt={award?.imagealt || "Award Image"}
                                  className="rounded-t-xl object-cover"
                                  fill
                                />
                              )}
                            </Box>
                            <Box
                              as="div"
                              className="flex flex-col justify-between h-full p-4 space-y-2"
                            >
                              <Text
                                as="h3"
                                className="font-sans text-xl font-extrabold"
                              >
                                {award?.label}
                              </Text>
                              {award?.link ? (
                                <Link
                                  href={award?.link}
                                  aria-label={award?.linkTitle}
                                  target={award?.target}
                                  className="text-brandSecondary underline font-bold text-body mt-auto"
                                >
                                  {award?.linkTitle}
                                </Link>
                              ) : (
                                <Text
                                  as="p"
                                  className="text-brandSecondary underline font-bold text-body mt-auto"
                                >
                                  {award?.linkTitle}
                                </Text>
                              )}
                            </Box>
                          </Box>
                        ))}
                    </Box>
                  </TabPanel>
                ))}

              {/* Below section not available in API */}
              <Box as="div" className="space-y-4 text-body">
                {props?.bottomDesc && (
                  <Box as="div" className="[&>p]:py-6 last:[&_p]:py-0">
                    {RenderHTML(props?.bottomDesc)}
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </Tabs>
      </SiteContainer>
    </Box>
  );
};

export default AwardWinners;
