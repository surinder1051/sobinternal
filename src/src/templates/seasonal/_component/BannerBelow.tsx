"use client"
import { AemHost } from '@/utils/constant'
import { Box, Button, InnerBannerFull, Text } from '@dxp-feed/ui'
import React from 'react'

const BannerBelow:React.FC<any> = ({props}) => {
  return (
    <Box as="div" className="lg:my-12 my-6">
    <InnerBannerFull
      imageSrc={AemHost+props?.image}
      imageAlt={AemHost+props?.imagealt}
      color="green"
      className="custom-container-class  [&>div>div.row>div]:!flex-row-reverse [&>div:last-child]:!left-0"
      contentClass="gap-4 px-3 pt-6 py-12 lg:py-4"
      imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
    >
      <Text as="h2" className="font-sans text-3xl md:text-5xl lg:text-4xl font-bold text-brandWhite">
        {props?.title}
      </Text>
      <Text as="p" className="text-base text-brandWhite">
        {props?.description}
      </Text>
      <Button variant="outline" className="max-w-max font-normal text-body &:hover![border-2] !border-brandWhite" aria-label={props?.linkAreaLabel}>
        {props?.linktitle}
      </Button>
    </InnerBannerFull>
  </Box>
  )
}

export default BannerBelow