import { Box, Text } from '@dxp-feed/ui';
import React from 'react'
import ImageWrapper from '../ImageWrapper';

const ScenePlusTag = () => {
  return (
    <Box as="div">
        <Box as="span" className="bg-brandBlack inline-flex items-center gap-[3px] justify-center py-1 px-6 h-[40px] rounded-3xl">
            <ImageWrapper
                src={"/assets/products/scene-plus.svg"}
                width={16}
                height={16}
                alt={"Scene icon"}
            />
            <Text as="span" className="text-body text-brandWhite font-bold">
                {"500"}
            </Text>
            <Text
            as="span"
            className="bg-purple300 text-body h-[18px] leading-[18px] text-brandWhite font-bold rounded-tl-[5px] rounded-tr-[0px] rounded-bl-[0px] rounded-br-[5px] px-[3.5px]"
            >
                {`PTS`}
            </Text>
        </Box>
    </Box>
  )
}

export default ScenePlusTag;
