"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Box,
  Text,
  Button,
} from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import { SiteContainer } from "@/components/Container";
import EmblaSlider from "@/components/EmblaSlider";
import { SliderItem } from "@/utils/types/aem";
import Link from "@/components/Link";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";

const SpecialOccasion = ({ props }:any) => {
  const  slider  = props
  if (!slider) return null;
  return (
    <Box as="div" className="bg-grey100 py-6 lg:py-12" role="contentinfo">
      <SiteContainer>
        <Box
          as="div"
          className="flex flex-col gap-3 lg:gap-4 text-center mb-4 lg:mb-8"
        >
          <Text as="h2" className="text-3xl font-sans">
            {slider?.title}
          </Text>
          <Text as="p" className="max-w-[720px] m-auto">
            {slider?.description}
          </Text>
        </Box>
        <EmblaSlider
          align="start"
          thumbnails={false}
          showControls={true}
          options={{ loop: true, dragFree: true }}
          slidesPerView={{ base: 1.2, sm: 1.2, ssm: 2.3, lg: 4 }}
          slidesToScroll={{ base: 1.2, sm: 1.2, ssm: 2.3, lg: 4 }}
          className="productlistSlider"
        >
          {slider?.slidersList && slider?.slidersList.length > 0
            ? slider?.slidersList.map((slidersList: SliderItem, key:any) => (
                <Card
                  className="shadow-[0_0_4px_0_rgba(0,0,0,0.25)] !rounded-xl overflow-visible h-full flex flex-col"
                  key={slidersList.description + key}
                >
                  <CardHeader className="flex items-center justify-center !border-[0px] !p-0 relative h-[169px]">
                    <Box
                      as="div"
                      className="flex items-center justify-center w-full"
                    >
                      <ImageWrapper
                        src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${slidersList?.image}`}
                        alt={slidersList?.imagealt}
                        width={342}
                        height={169}
                        className="flex-1 h-[169px] w-full object-cover rounded-t-xl"
                      />
                    </Box>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-1">
                    <Box as="div">
                      <CardTitle className="!text-brandBlack !text-xl mb-2 font-raleway font-extrabold">
                        {slidersList?.label}
                      </CardTitle>
                      <CardDescription className="!text-[14px] leading-[21px] !text-brandBlack mb-4">
                        {slidersList?.description?.length > 80
                          ? `${slidersList.description.slice(0, 80)}...`
                          : slidersList?.description}
                      </CardDescription>
                    </Box>
                    <CardDescription className="mt-auto">
                      <Button
                        asChild
                        variant="primary"
                        className="font-normal !text-body w-full 2xs:w-auto"
                      >
                        <Link className="py-[9.5px] px-6 !text-body text-brandWhite" href={slidersList?.link ?? "#"} target={slidersList?.target ?? "_blank"} aria-label={"Browse"}>
                          {slidersList?.linkTitle}
                        </Link>
                      </Button>
                    </CardDescription>
                  </CardContent>
                </Card>
              ))
            : null}
        </EmblaSlider>
      </SiteContainer>
    </Box>
  );
};

export default SpecialOccasion;
