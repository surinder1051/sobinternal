"use server";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import ImageWrapper from "@/components/ImageWrapper";
import FooterNavigationClient from "./Content";
import { SiteContainer } from "@/components/Container";
import Cta from "./FooterCta";
 
function FooterMenu({ footerData }: any) {
  const aemPathUrl = process.env.NEXT_PUBLIC_AEM_PATH_URL || "";
 
  return (
    <Box
      as="div"
      className="pb-[48px] lg:pb-[40px] pt-[0] lg:pt-[40px] bg-brandWhite"
      role="navigation"
    >
      <SiteContainer>
        <Box as="div" className="grid-cols-1 lg:grid-cols-5 grid">
          <FooterNavigationClient
            horizontalList={footerData?.horizontalList}
            verticalList={footerData?.verticalList}
          />
          <Box as="div" className="col-span-1 pt-[0px] lg:pt-0">
            <main>
              <Text
                as="p"
                className="border-t-[0.5px] border-grey350 pt-[15px] lg:pt-[0px] lg:border-none text-brandBlack text-body font-semibold leading-normal mb-2"
              >
                {footerData?.stayintheloop}
              </Text>
              <Text
                as="p"
                className="text-grey900 text-sm font-normal leading-normal mb-4"
              >
                {footerData?.stayintheloopdesc}
              </Text>
              <Cta
                link={footerData?.newsletterlink ?? "#"}
                target={footerData?.newsletterlinktarget}
                className="font-normal border-grey350 border-[1px] !text-body px-[24px]"
                ariaLabel="Join our newsletter"
                datalayerobj={{
                  event: "nav_footer",
                  click_text: footerData?.newslettertitle,
                  click_url: footerData?.newsletterlink || "default",
                }}
              >
                {footerData?.newslettertitle}
              </Cta>
              <Text
                as="p"
                className="text-brandBlack text-body font-semibold leading-normal mt-6 pt-[16px] lg:pt-[0] border-grey350 border-t-[0.5px] lg:border-t-[0px]"
              >
                {footerData?.appstitle}
              </Text>
            </main>
            <Box as="div" className="flex flex-row gap-3 pt-4">
              <Cta
                link={footerData?.appleappstorelink ?? "#"}
                aria-label={footerData?.appleappstoreimagealt}
                target={footerData?.appleappstorelinktarget}
                datalayerobj={{
                  event: "app_downloads",
                  click_text: "iOS",
                  click_url: footerData?.appleappstorelink || "default",
                  section: "Footer"
                }}
                border={false}
              >
                <ImageWrapper
                  src={`${aemPathUrl}${footerData?.appleappstoreimage || ""}`}
                  width={107}
                  height={34}
                  alt={footerData?.appleappstoreimagealt}
                  srcSet={`${aemPathUrl}${footerData?.appleappstoreimage || ""}?w=107 107w, ${aemPathUrl}${footerData?.appleappstoreimage || ""}?w=214 214w`}
                  sizes="(max-width: 768px) 107px, 107px"
                  ClassName="lg:h-[34px]"
                />
              </Cta>
              <Cta
                link={footerData?.googleplaystorelink}
                target={footerData?.googleplaystorelinktarget}
                aria-label={footerData?.googleplaystoreimagealt}
                datalayerobj={{
                  event: "app_downloads",
                  click_text: "Android",
                  click_url: footerData?.googleplaystorelink || "default",
                  section: "Footer"
                }}
                border={false}
              >
                <ImageWrapper
                  src={`${aemPathUrl}${footerData?.googleplaystoreimage || ""}`}
                  width={107}
                  height={34}
                  alt={footerData?.googleplaystoreimagealt}
                  srcSet={`${aemPathUrl}${footerData?.googleplaystoreimage || ""}?w=107 107w, ${aemPathUrl}${footerData?.googleplaystoreimage || ""}?w=214 214w`}
                  sizes="(max-width: 768px) 107px, 107px"
                  ClassName="lg:h-[34px]"
                />
              </Cta>
            </Box>
            <Box
              as="div"
              className="text-brandBlack text-body font-semibold leading-normal mt-4"
            >
              <Cta
                link={footerData?.learnmorelink}
                target={footerData?.learnmorelinktarget}
                className="text-body font-bold leading-normal mt-4 underline hover:no-underline text-brandSecondary py-3 "
                aria-label={footerData?.learnmoretitle}
                datalayerobj={{
                  event: "nav_footer",
                  click_text: "Learn More",
                  click_url: footerData?.learnmorelink || "default",
                }}
                border={false}
              >
                {footerData?.learnmoretitle}
              </Cta>
            </Box>
          </Box>
        </Box>
 
        <Box
          as="div"
          className="copyright-footer border-t-[0.5px] lg:border-t border-grey350 lg:border-[#C4C4C4] pt-5 mt-5 lg:pt-6 lg:mt-6"
        >
          <Box
            as="div"
            className="lg:flex flex-row items-center justify-between"
          >
            <Text
              as="p"
              className="text-brandBlack text-body font-normal leading-normal lg:w-1/2"
            >
              {footerData?.copyrighttitle}
            </Text>
            <Text
              as="ul"
              className="copyright-menu-items flex items-center lg:justify-end pt-[16px] lg:pt-[0] gap-2 2xs:gap-4 lg:gap-[40px] lg:w-1/2 [&>li>a:hover]:text-brandSecondary"
            >
              {footerData?.additionalLinks?.map((item: any, i: number) => (
                <Text as="li" key={item.label + i}>
                  {i === 0 ? (
                    <Link
                      href={item.link ?? "#"}
                      target={item.target}
                      aria-label={item.label}
                      prefetch={false}
                    >
                      <ImageWrapper
                        src="/logo-adchoices.svg"
                        alt="ad choices logo"
                        height={25}
                        width={90}
                        className="max-w-[65px] 3xs:max-w-[75px] 2xs:max-w-[90px]"
                      />
                    </Link>
                  ) : (
                    <Link
                      href={item.link ?? "#"}
                      target={item.target}
                      className="inline-block text-brandBlack text-xs 3xs:text-sm 2xs:text-body hover:underline"
                      aria-label={item.label}
                      prefetch={false}
                    >
                      {item.label}
                    </Link>
                  )}
                </Text>
              ))}
            </Text>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
}
 
export default FooterMenu;
 
 