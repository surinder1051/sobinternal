"use client";
import ImageWrapper from "@/components/ImageWrapper";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { AemHost } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { Card, CardHeader } from "@dxp-feed/ui/Card";
import { Text } from "@dxp-feed/ui/Text";

const TimeLineCard: React.FC<any> = ({ data }) => {
  return (
    <Box className="relative">
      <Card
        className="relative pb-10 cursor-pointer h-full p-6 border-[1px] border-grey300 border-solid rounded-[12px]
     !shadow-[0_0_4px_0_rgba(0,0,0,0.25)]"
      >
        <Box
          as="div"
          className="relative overflow-hidden pt-[56.35%] imageTimelineBlock"
        >
          {data?.image && data?.image?.includes(".com") ? (
            <iframe
              title="dasnfklsdj"
              src={data?.image}
              className="absolute top-0 left-0 object-cover w-full h-full"
              tabIndex={-1}
            ></iframe>
          ) : (
            <>
              {data?.image && (
                <ImageWrapper
                  src={AemHost + data?.image}
                  alt={data.imagealt}
                  width={416}
                  height={260}
                  className="absolute top-0 left-0 object-cover w-full"
                />
              )}
            </>
          )}
        </Box>
        <CardHeader className="border-none flex flex-col gap-4 pb-2 min-h-[220px] !px-0 !py-6 timelineDetails">
          <Text as="h2" className="text-base font-bold">
            {data?.title} {/* Use title from the data prop */}
          </Text>
          <Text as="p" className="text-[14px] text-grey900 font-normal pb-4">
            {RenderHTML(data?.description)}
          </Text>
        </CardHeader>
      </Card>
      {/* Container for the Year with Absolute Positioning */}
      <Box as="div">
        <Box
          className="text-center absolute left-0 right-0 bottom-[-85px] before:content-['']
     before:absolute before:top-[20px] before:-z-20 before:left-0 before:h-[1px]  before:bg-grey350 before:w-[calc(100%+30px)]"
        >
          <span className="year font-bold text-gray-700 font-sans text-3xl inline-flex items-center px-4 bg-brandWhite">
            {data?.year}
          </span>
        </Box>
      </Box>
    </Box>
  );
};

export default TimeLineCard;
