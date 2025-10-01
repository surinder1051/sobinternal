"use client";
import EmblaSlider from "@/components/EmblaSlider";
import { Box } from "@dxp-feed/ui/Box";
import TimeLineCard from "./TimeLineCard";
import { SiteContainer } from "@/components/Container/";
import useWindowSize from "@/utils/hooks/useWindowSize";
import "@/styles/emblaTimelineSlider.css";
const TimeLineSlider = ({ props }: any) => {
  const { width } = useWindowSize();
  const timeline =
    width <= 1023
      ? props?.timeline.slice(1, props?.timeline.length - 1)
      : props?.timeline;

  return (
    <SiteContainer className="xl:mr-auto xl:px-[48px] px-0 ml-6 2md:mr-0 mr-6">
      {Array.isArray(timeline) && (
        <Box as="div" className="flex flex-col gap-6 py-6 md:py-12">
          <EmblaSlider
            align="center"
            options={{ loop: false, align: "center" }}
            slidesPerView={{ base: 1, sm: 1, md: 1, lg: 3, xl: 3, xxl: 3 }}
            slidesToScroll={{ base: 1 }}
            showControls={true}
            thumbnails={false}
            slideClassName="grid !pb-[10px]"
            disableActiveForFirstLast={true}
            viewportClassName="!overflow-visible [&>*:last-child>div]:bg-brandWhite [&>*:last-child>div>button:last-child]:bg-brandWhite"
            className={` timeline_slider embla_ArticleSlider !overflow-visible
         [&>div>div>div>div]:grid   
         [&>div>div:last-child>div>button:last-child]:bg-brandWhite
         [&>div>div:last-child>div>button:first-child]:opacity-100
         [&>div>div:last-child>div>button:first-child]:bg-brandWhite
         [&>div>div>div>div>div]:h-full           
         [&>div>div:last-child>div>div]:invisible  [&>div>div:last-child>div>div]:min-w-[150px] [&_.embla__row]:bg-red200`}
          >
            {timeline.map((slide: any, i: number) => (
              <TimeLineCard key={i + "key"} data={slide} />
            ))}
          </EmblaSlider>
        </Box>
      )}
    </SiteContainer>
  );
};

export default TimeLineSlider;
