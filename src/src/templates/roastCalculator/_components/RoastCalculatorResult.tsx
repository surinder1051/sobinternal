import EmblaSlider from "@/components/EmblaSlider";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import RoastCard from "./RoastCard";
import ImageWrapper from "@/components/ImageWrapper";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useRef,
} from "@/utils/hooks/reactUseCustomHooks";
import { resetFilterData, updateSelectedRoast } from "@/utils/redux/roast/rostCalculator";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const RoastCalculatorResult: React.FC = () => {
  const detailPanelRef = useRef<HTMLDivElement | null>(null);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch (resetFilterData())
  },[])

  const handleSlideClick = (data: any) => {
    dispatch(updateSelectedRoast({ data: { ...data } }));
    setTimeout(() => {
      let scroll = 800;
      if (window.innerWidth < 768) {scroll = 1050}
      window.scrollTo({
        top: scroll,
        behavior: "smooth",
      });
    }, 100);
    
  };

  const { filteredData, selectedRoast } = useAppSelector(
    (state) => state.getRostDataSlice ?? []
  );
  const { layout }: any = useAppSelector(
    (state) => state.getRoastCalculatorLayoutSlice
  );
  const detailCard = (title: string, icon: string, value: string) => (
    <Box
      as="div"
      className="xs:w-1/3 w-full flex-col flex items-center justify-center border border-grey350 rounded-[12px] py-3"
      key={title}
    >
      <Box
        as="span"
        className={`${icon} text-brandSecondary text-[22px] flex flex-col items-center justify-center`}
      />
      <Text as="p" className="font-normal text-body text-center mt-1">
        {title}
      </Text>
      <Text as="h3" className="text-body text-center pb-0 font-bold p-2 ">
        {value}
      </Text>
    </Box>
  );

  return (
    <>
      {filteredData?.length > 0 && (
        <Box as="div" className=" flex flex-col gap-6">
          <Box as="div" className="flex flex-col gap-2">
            <Text as="h4" className="title-tertiary w-full text-3xl font-sans">
              {layout?.resulttitle}  
            </Text>
            <Text as="p" className="text-[14px] text-grey900">
              {layout?.resultdesc}
            </Text>
          </Box>
          <EmblaSlider
            align="start"
            thumbnails={false}
            showControls={filteredData.length > 4}
            options={{ loop: false, dragFree: true }}
            slidesPerView={{ base: 1, sm: 1, md: 2, lg: 4, xxl: 4 }}
            slidesToScroll={{ base: 1 }}
            className="roasterSlider [&_.embla__controls]:bg-red300 xl:!ml-[0] xl:!w-full xl:!max-w-full"
          >
            {Array?.isArray(filteredData) &&
              filteredData.map((slide: any, index: any) => (
                <Box
                  as="div"
                  className="cursor-pointer h-full [&>div]:h-full  [&>div>div]:h-full"
                  key={index + "key"}
                >
                  <RoastCard
                    resultCards={true}
                    selectedCard={
                      selectedRoast?.id == slide?.id || selectedRoast == null
                    }
                    data={slide}
                    key={index + "keyRoast"}
                    id={slide.id}
                    handleClick={() => {
                      handleSlideClick(slide);
                    }}
                    index={index}
                  />
                </Box>
              ))}
          </EmblaSlider>
          <Box ref={detailPanelRef} className="mt-[-24px]" />
          {selectedRoast !== null && (
            <Box as="div" className="flex flex-col gap-6 fullRecipePanel">
              {/* {filteredData.length > 0 && selectedIndex !== null ? 
              ( */}
              <Box
                as="div"
                id="detailRecipePanel"
                className="flex flex-col-reverse justify-between bg-brandWhite w-full rounded-[12px] lg:flex-row shadow-sm"
              >
                <Box
                  as="div"
                  className="lg:py-10 py-4 md:py-6 px-6 lg:flex-[0_0_47%] flex-[0_0_100%] lg:w-1/2 w-full"
                >
                  <Box as="div" className="gap-4 flex flex-col">
                    <Text
                      as="h3"
                      className="lg:text-5xl text-grey950 md:text-2xl text-xl font-extrabold font-sans"
                    >
                      {selectedRoast?.title}
                    </Text>
                    <Text
                      as="p"
                      className="font-normal text-body text-grey900"
                    >{RenderHTML((selectedRoast?.description.html ?? "").replace("Available for a limited time.", ""))}</Text>
                  </Box>
                  <Box
                    as="div"
                    className="my-6 xs:flex-row gap-[16px] flex flex-col"
                  >
                    {detailCard(
                      "Protein Needed",
                      "icon-meat-slice",
                      JSON.parse(selectedRoast?.roastRecipes ?? "{}")
                        ?.proteinNeeded
                    )}
                    {detailCard(
                      "Serving",
                      "icon-user-profile",
                      JSON.parse(selectedRoast?.roastRecipes ?? "{}")
                        ?.servingSize
                    )}

                    {detailCard(
                      "Internal Temperature",
                      "icon-time",
                      JSON.parse(selectedRoast?.roastRecipes ?? "{}")
                        ?.internalTemp
                    )}
                  </Box>
                  <Box
                    as="div"
                    className="flex flex-col gap-[16px] [&_span>em]:mb-4 [&_span>em]:block [&_span>ul]:list-disc [&_span>ul]:pl-6 [&_span>ul>li]:text-body  [&_span>ul>li]:mb-1  [&_span>ul>li]:text-neutral-800"
                  >
                    <Text
                    >{RenderHTML(JSON.parse(selectedRoast?.roastRecipes ?? "{}")
                      ?.mainDescription)}</Text>
                  </Box>
                </Box>
                <Box
                  as="div"
                  className=" relative lg:flex-[0_0_53%] flex-[0 0 100%] lg:w-1/2 w-full lg:rounded-[0_12px_12px_0] rounded-[12px_12px_0px_0px]"
                >
                  <ImageWrapper
                    src={
                      selectedRoast?.featuredImage?._publishUrl ||
                      "/assets/placeholder-image.jpg"
                    }
                    alt={selectedRoast?.image?.alt || "Default recipe image"}
                    width={1000}
                    height={1000}
                    className="lg:!absolute relative h-full right-0 top-0 left-0 object-cover lg:rounded-[0_12px_12px_0] rounded-[12px_12px_0px_0px]"
                  />
                </Box>
              </Box>
            </Box>
          )}
        </Box>
      )}
    </>
  );
};
export default RoastCalculatorResult;
