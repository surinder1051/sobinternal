"use client";
import { Text } from "@dxp-feed/ui/Text";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { Box } from "@dxp-feed/ui/Box";
import Link from "@/components/Link";
import React from "react";
import { AemHost } from "@/utils/constant";
import { SiteContainer } from "@/components/Container";
import { useState } from "@/utils/hooks/reactUseCustomHooks";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const BannerBelow: React.FC<any> = ({ props }) => {
  const [showForm, isShowForm] = useState(false);

  const showFormClick = (event?: React.MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault();
    isShowForm(!showForm);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      isShowForm(!showForm);
    }
  };

  return (
    <SiteContainer className="w-full">
      <Box as="div" className="lg:my-12 my-6 rounded-lg overflow-hidden w-full">
        {props?.image && (
          <InnerBannerFull
            imageSrc={AemHost + props?.image}
            imageAlt={"seasonal-banner"}
            color="green"
            className="custom-container-class [&>div]:!p-6 2md:[&>div]:!p-8 lg:[&>div]:!p-0  [&>div>div.row>div]:!flex-row-reverse [&>div:last-child]:!left-0"
            contentClass="gap-4 px-4 py-0 xl:pl-[30px] xl:pr-[60px] xl:py-[18px]"
            imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
          >
            <Text
              as="h3"
              className="font-sans xs:text-2xl md:text-3xl text-xl font-bold text-brandWhite"
            >
              {props?.title}
            </Text>
            <Text as="p" className="text-brandWhite text-body">
              {RenderHTML(props?.description)}
            </Text>

            <Link
              href="#"
              target={props?.linktarget || props?.linktarget2}
              aria-label={props?.linktitle}
              role="button"
              className="font-body !text-base w-full 2xs:w-auto max-w-max text-brandWhite flex gap-2 mt-2 bg-transparent p-0 border-0 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-brandWhite"
              onClick={showFormClick}
              onKeyDown={handleKeyDown}
            >
              <Text as="span" className="font-bold">
                {props?.linktitle}
              </Text>
              <Text as="span" className="icon icon-right-arrow"></Text>
            </Link>
          </InnerBannerFull>
        )}

        {showForm && props?.link && (
          <Box as="div" className="lg:mt-8 mt-6 formPanel">
            <iframe
              src={props?.link}
              className="flex items-center justify-center w-full h-full min-h-[600px] [&>form]:!m-auto"
              title="Local Supplier Engagement Form"
            ></iframe>
          </Box>
        )}
      </Box>
    </SiteContainer>
  );
};

export default BannerBelow;
