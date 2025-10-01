import EmblaSlider from "@/components/EmblaSlider";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import RoastCard from "./RoastCard";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
interface RoastSliderProps {
  heading?: string;
}
const RoastSlider: React.FC<RoastSliderProps> = ({ heading }) => {
  const { rostData } = useAppSelector((state) => state.getRostDataSlice);
  const slidesData = rostData?.filter((item: any) => item.protein == heading);
  return (
    <>
      {slidesData?.length > 0 && (
        <Box as="div" className="flex flex-col gap-6">
          <Text as="h3" className="title-tertiary w-full font-sans">
            {heading}
          </Text>
          <EmblaSlider
            align="start"
            thumbnails={false}
            showControls={slidesData.length > 4}
            options={{ loop: false, dragFree: true }}
            slidesPerView={{ base: 1, sm: 1, md: 2, lg: 3, xl: 4, xxl: 4 }}
            slidesToScroll={{ base: 1 }}
            className="roasterSlider [&>div>div>div>div>div>div]:h-full [&>div>div>div>div>div]:h-full"
          >
            {slidesData.map((slide: any) => (
              <RoastCard key={slide.id} data={slide} />
            ))}
          </EmblaSlider>
        </Box>
      )}
    </>
  );
};
export default RoastSlider;
