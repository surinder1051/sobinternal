import React from 'react'
import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
const Banner = () => {
  return (
    <Box as="div" className="mx-auto max-w-[1920px]">
    <ImageWrapper
             src="/beef-eastern-campaign/banner-01.jpg"
             height={350}
             width={1920}
             className="max-h-[350px] object-cover w-full h-auto"
             alt="Banner"
           />
     </Box>
  )
}

export default Banner