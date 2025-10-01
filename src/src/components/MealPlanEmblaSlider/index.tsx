"use client";
import React, { useState, useEffect, useCallback, forwardRef } from "react";
import { addDataLayer } from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import useWindowSize from "@/utils/hooks/useWindowSize";
import banners from "@/utils/bannerData";
import { EmblaOptionsType, EmblaCarouselType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import "./embla.css";
import { widthSizes } from "@/utils/constant";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import ImageWrapper from "../ImageWrapper";
import { Button } from "@dxp-feed/ui/Button";
import { Box } from "@dxp-feed/ui/Box";

// Types
type EmblaSliderProps = {
  options?: EmblaOptionsType;
  align?: "start" | "center" | "end";
  images?: string[];
  slidesPerView?: {
    base: number;
    sm?: number;
    ssm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    xxl?: number;
  };
  slidesToScroll?: {
    base: number;
    sm?: number;
    ssm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    xxl?: number;
  };
  thumbnails?: boolean;
  showControls?: boolean;
  children?: React.ReactNode;
  className?: string;
  rowClassName?: string;
  viewportClassName?: string;
  containerClassName?: string;
  slideClassName?: string;
  slideImageClassName?: string;
  slideFullViewClassName?: string;
  containScrollSnap?: false | string;
  nextBtnClassName?: string;
  prevBtnClassName?: string;
  dotsClassName?: string;
  emblaControlsClassName?: string;
  onClick?: () => void;
  nextButtonFun?: any;
  PrevButtonFun?: any;
  dotButtonFun?: any;
  disableNext?: boolean;
  disablePrev?: boolean;
};

// Extend window type to include your custom property
declare global {
  interface Window {
    firstBannerViewed?: boolean;
  }
}
// Main EmblaSlider Component
const EmblaSlider = forwardRef<HTMLDivElement, EmblaSliderProps>(
  (
    {
      options = { loop: true }, // Default options
      align = "start",
      containScrollSnap = false,
      images,
      className = "",
      rowClassName = "",
      viewportClassName = "",
      containerClassName = "",
      slideClassName = "",
      slideImageClassName = "",
      slideFullViewClassName = "",
      nextBtnClassName = "",
      prevBtnClassName = "",
      dotsClassName = "",
      emblaControlsClassName = "",
      thumbnails = false,
      showControls = true,
      slidesPerView,
      slidesToScroll,
      onClick,
      children,
      nextButtonFun,
      PrevButtonFun,
      dotButtonFun,
      disableNext = false,
      disablePrev = false,
    },
    ref
  ) => {
    const [currentSlidesPerView, setCurrentSlidesPerView] = useState(
      slidesPerView?.base ?? 1
    );

    const [currentSlidesToScroll, setCurrentSlidesToScroll] = useState(
      slidesToScroll?.base ?? 1
    );
    const [isLoaded, setIsLoaded] = useState(false);

    const mergedOptions = {
      align,
      className,

      containInViewport: true,
      containScrollSnap,
      ...options,
      slidesToScroll: currentSlidesToScroll,
    };
    const [emblaRef, emblaApi] = useEmblaCarousel(mergedOptions);

    const cascadeValues = (breakpoints: { [key: string]: number }) => {
      const cascaded = { ...breakpoints };

      // Order matters: from smaller to larger
      const sizes = ["base", "sm", "ssm", "md", "lg", "xl", "xxl"];
      for (let i = 1; i < sizes.length; i++) {
        const prevSize = sizes[i - 1];
        const currentSize = sizes[i];

        if (cascaded[currentSize] === undefined) {
          cascaded[currentSize] = cascaded[prevSize];
        }
      }

      return cascaded;
    };

    // Cascade slidesPerView and slidesToScroll
    const cascadedSlidesPerView = cascadeValues(slidesPerView ?? {});
    const cascadedSlidesToScroll = cascadeValues(slidesToScroll ?? {});

    useEffect(() => {
      const updateResponsiveValues = () => {
        const width = window.innerWidth;

        if (width < 374) {
          setCurrentSlidesPerView(cascadedSlidesPerView.base);
          setCurrentSlidesToScroll(cascadedSlidesToScroll.base);
        } else if (width < 576) {
          setCurrentSlidesPerView(cascadedSlidesPerView.sm);
          setCurrentSlidesToScroll(cascadedSlidesToScroll.sm);
        } else if (width < 768) {
          setCurrentSlidesPerView(cascadedSlidesPerView.ssm);
          setCurrentSlidesToScroll(cascadedSlidesToScroll.ssm);
        } else if (width < 992) {
          setCurrentSlidesPerView(cascadedSlidesPerView.md);
          setCurrentSlidesToScroll(cascadedSlidesToScroll.md);
        } else if (width < 1100) {
          setCurrentSlidesPerView(cascadedSlidesPerView.lg);
          setCurrentSlidesToScroll(cascadedSlidesToScroll.lg);
        } else if (width < 1280) {
          setCurrentSlidesPerView(cascadedSlidesPerView.xl);
          setCurrentSlidesToScroll(cascadedSlidesToScroll.xl);
        } else {
          setCurrentSlidesPerView(cascadedSlidesPerView.xxl);
          setCurrentSlidesToScroll(cascadedSlidesToScroll.xxl);
        }
      };

      updateResponsiveValues();
      window.addEventListener("resize", updateResponsiveValues);
      return () => window.removeEventListener("resize", updateResponsiveValues);
    }, [cascadedSlidesPerView, cascadedSlidesToScroll]);

    const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(
      emblaApi ?? undefined
    );
    const {
      prevBtnDisabled,
      nextBtnDisabled,
      onPrevButtonClick,
      onNextButtonClick,
    } = usePrevNextButtons(emblaApi ?? undefined, disablePrev, disableNext);

    const slideStyle = {
      flex: `0 0 ${100 / currentSlidesPerView}%`,
    };
    const { width } = useWindowSize();
    const bannerData =
      width <= widthSizes.fullWidthBannerData
        ? banners.fullWidthMobileBannerData
        : banners.fullWidthBannerData;

    useEffect(() => {
      setTimeout(() => {
        setIsLoaded(true);
      }, 100);
      try {
        if (!emblaApi) return;
        const viewedBanners = new Set<number>();
        // Trigger first view event only once for first banner
        if (typeof window !== "undefined" && !window.firstBannerViewed) {
          const currentIndex = emblaApi.selectedScrollSnap();

          if (currentIndex === 0) {
            const currentBanner = bannerData[currentIndex];
            addDataLayer({
              event: "banner_view",
              click_text: `${currentBanner.alt}`,
              click_url: `${currentBanner.pos}`,
              page_title: document.title,
            });

            // Set window flag to prevent firing again in this session
            window.firstBannerViewed = true;
          }
        }
        const onSelect = () => {
          const selectedIndex = emblaApi.selectedScrollSnap();

          // If the banner at the current index has not been viewed
          if (!viewedBanners.has(selectedIndex)) {
            viewedBanners.add(selectedIndex); // Mark the banner as viewed

            const currentBanner = bannerData[selectedIndex];
            if (currentBanner) {
              addDataLayer({
                event: "banner_view",
                click_text: `${currentBanner.alt}`,
                click_url: `${currentBanner.pos}`,
                page_title: document.title,
              });

              sendSalesforceInteraction({
                name: "homepage_view",
                banner: process?.env?.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                isAnonymous: 1,
                gigyaUid: "",
                text: `${currentBanner.alt}`,
                section: "banner",
                utmSource: getUTMParameter("utm_source"),
                utmMedium: getUTMParameter("utm_medium"),
                utmCampaign: getUTMParameter("utm_campaign"),
              });
            }
          }
        };
        emblaApi.on("select", onSelect);
        return () => {
          emblaApi.off("select", onSelect);
        };
      } catch (error) {
        console.error("Error in EmblaSlider:", error);
      }
      console.log("isLoaded isLoaded  isLoaded ==================>:", isLoaded);
    }, [emblaApi, bannerData, isLoaded]);

    useEffect(() => {
      if (emblaApi && ref) {
        // @ts-expect-error juset
        if (ref?.onScrollCapture) {
          // @ts-expect-error juset
          emblaApi.on("slidesInView", ref?.onScrollCapture);
        }
      }
    }, [emblaApi]);

    return (
      <section
        className={`embla__wrapper mx-auto w-full max-w-full ${className ?? ""}`}
      >
        {isLoaded && (
          <Box as="div" className={`embla__row ${rowClassName}`}>
            <Box
              as="div"
              className={`embla__viewport !pb-2 ${viewportClassName}`}
              tabIndex={-1}
              ref={emblaRef}
            >
              <Box
                as="div"
                className={`embla__container ${containerClassName}`}
                tabIndex={-1}
                ref={ref}
              >
                {emblaApi && images && images.length > 0
                  ? images.map((src, index) => (
                      <Box
                        as="div"
                        className={`embla__slide items-stretch tab ${slideFullViewClassName}`}
                        key={src}
                        style={slideStyle}
                        tabIndex={-1}
                      >
                        <ImageWrapper
                          src={src}
                          width={400}
                          height={350}
                          alt={`Slide ${index + 1}`}
                          className={`embla__slide__img w-full ${slideImageClassName}`}
                          tabIndex={-1}
                        />
                      </Box>
                    ))
                  : React.Children.map(children, (child) => (
                      <Box
                        as="div"
                        className={`embla__slide items-stretch tab ${slideClassName}`}
                        style={slideStyle}
                      >
                        {child}
                      </Box>
                    ))}
              </Box>
            </Box>

            {thumbnails && (
              <Thumbnails className="flex gap-2 justify-between mt-4">
                {emblaApi && images && images.length > 0
                  ? images.map((src, index) => (
                      <Button
                        key={src}
                        variant="icon"
                        className={`embla__thumbnail p-0 rounded-2xl ${index === selectedIndex ? "embla__thumbnail--selected border border-solid border-black" : ""}`}
                        onClick={() => emblaApi?.scrollTo(index)}
                      >
                        <ImageWrapper
                          width={100}
                          height={100}
                          src={src}
                          alt={`Thumbnail ${index + 1}`}
                        />
                      </Button>
                    ))
                  : React.Children.map(children, (child, index) => (
                      <Button
                        key={index}
                        className={`embla__thumbnail_custom ${index === selectedIndex ? "embla__thumbnail--selected" : ""}`}
                        onClick={() => emblaApi?.scrollTo(index)}
                      >
                        {child}
                      </Button>
                    ))}
              </Thumbnails>
            )}

            {showControls && (
              <Box
                as="div"
                className={`embla__controls !flex  !justify-center ${emblaControlsClassName}`}
              >
                <Box as="div" className="embla__buttons !flex">
                  <PrevButton
                    // onClick={onPrevButtonClick}
                    onClick={() => {
                      onPrevButtonClick();
                      PrevButtonFun();
                    }}
                    disabled={prevBtnDisabled}
                    prevBtnClassName={prevBtnClassName}
                    aria-label="Previous Button"
                  />
                  <Box as="div" className="embla__dots">
                    {scrollSnaps.map((_, index) => (
                      <DotButton
                        key={index}
                        aria-label={`slide ${index}`}
                        onClick={() => {
                          onDotButtonClick(index)
                          dotButtonFun(index);
                        }}
                        className={`${dotsClassName} embla__dot bg-grey300 border border-grey300 p-0 pointer-events-none   ${index === selectedIndex ? " embla__dot--selected bg-brandSecondary  border-brandSecondary" : ""}`}
                      />
                    ))}
                  </Box>
                  <NextButton
                    // onClick={onNextButtonClick}
                    onClick={() => {
                      onNextButtonClick();
                      nextButtonFun();
                    }}
                    disabled={nextBtnDisabled}
                    nextBtnClassName={nextBtnClassName}
                    aria-label="Next Button"
                  />
                </Box>
              </Box>
            )}
          </Box>
        )}
      </section>
    );
  }
);

// Hook: Prev/Next Button Handlers
const usePrevNextButtons = (
  emblaApi: EmblaCarouselType | undefined,
  disablePrev: boolean,
  disableNext: boolean
): {
  prevBtnDisabled: boolean;
  nextBtnDisabled: boolean;
  onPrevButtonClick: () => void;
  onNextButtonClick: () => void;
} => {
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const onPrevButtonClick = useCallback(() => {
    if (!disablePrev) emblaApi?.scrollPrev();
  }, [emblaApi, disablePrev]);
  const onNextButtonClick = useCallback(() => {
    if (!disableNext) emblaApi?.scrollNext();
  }, [emblaApi, disableNext]);

  const onSelect = useCallback(() => {
    if (emblaApi) {
      setPrevBtnDisabled(disablePrev || !emblaApi.canScrollPrev());
      setNextBtnDisabled(disableNext || !emblaApi.canScrollNext());
    }
  }, [emblaApi, disablePrev, disableNext]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onSelect]);

  return {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  };
};

// Hook: Dot Button Handlers
const useDotButton = (
  emblaApi: EmblaCarouselType | undefined
): {
  selectedIndex: number;
  scrollSnaps: number[];
  onDotButtonClick: (index: number) => void;
} => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onDotButtonClick = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const onInit = useCallback(() => {
    if (emblaApi) setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onInit();
    onSelect();
    emblaApi.on("reInit", onInit).on("select", onSelect);
  }, [emblaApi, onInit, onSelect]);

  return { selectedIndex, scrollSnaps, onDotButtonClick };
};

// Component: Prev Button
const PrevButton: React.FC<
  React.ComponentPropsWithoutRef<"button"> & { prevBtnClassName?: string }
> = ({ children, prevBtnClassName, ...restProps }) => (
  <Button
    variant="primary"
    className={`${prevBtnClassName} embla__button embla__button--prev !border rounded-full border-brandSecondary [&:before]:hidden  hover:bg-transparent focus:bg-transparent
    bg-transparent cursor-pointer w-[40px] h-[40px] flex items-center justify-center text-[#333] [&[disabled]]:cursor-not-allowed [&[disabled]]:border-[#dcdcdc]`}
    type="button"
    {...restProps}
  >
    <Box
      as="span"
      className="text-brandSecondary icon-prev-arrow !text-sm"
    ></Box>
    {children}
  </Button>
);

// Component: Next Button
const NextButton: React.FC<
  React.ComponentPropsWithoutRef<"button"> & { nextBtnClassName?: string }
> = ({ nextBtnClassName, children, ...restProps }) => (
  <Button
    variant="primary"
    className={`${nextBtnClassName}embla__button embla__button--next !border rounded-full border-brandSecondary bg-transparent [&:before]:hidden  hover:bg-transparent focus:bg-transparent
    cursor-pointer w-[40px] h-[40px] flex items-center justify-center text-[#333] [&[disabled]]:cursor-not-allowed [&[disabled]]:border-[#dcdcdc]`}
    type="button"
    {...restProps}
  >
    <Box
      as="span"
      className="text-brandSecondary icon-next-arrow !text-sm"
    ></Box>
    {children}
  </Button>
);

// Component: Dots Button
const DotButton: React.FC<React.ComponentPropsWithoutRef<"button">> = ({
  children,
  ...restProps
}) => (
  <Button type="button" variant="icon" className={`p-0`} {...restProps}>
    {children}
  </Button>
);

// Component: Embla thumbnails
const Thumbnails: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className, children }) => {
  return (
    <Box as="div" className={`embla__thumbnails ${className}`}>
      {children}
    </Box>
  );
};
export default EmblaSlider;
