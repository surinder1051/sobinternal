import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
  useEffect,
} from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { addDataLayer } from "@/helpers/dataLayer";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { getUTMParameter } from "@/helpers/getUTMParameters";
interface SplideSliderProps {
  slidesPerView?: {
    base?: number;
    xsm?: number;
    sm?: number;
    ssm?: number;
    md?: number;
    smd?: number;
    lg?: number;
    xl?: number;
    xml?: number;
    xxl?: number;
  };
  slidesToScroll?: {
    base?: number;
    xsm?: number;
    sm?: number;
    ssm?: number;
    md?: number;
    smd?: number;
    lg?: number;
    xl?: number;
    xml?: number;
    xxl?: number;
  };
  options?: any;
  showControls?: boolean;
  slideClassName?: string;
  isShowArrow?: boolean;
  isCenterArrow?: boolean;
  children: React.ReactNode;
  /*data layer use*/
  carouselData?: any;
  bannerKey?: boolean;

  // New props for custom classes
  className?: string;
  wrapperClassName?: string;
  rowClassName?: string;
  viewportClassName?: string;
  containerClassName?: string;
  controlsClassName?: string;
  buttonsClassName?: string;
  paginationClassName?: string;
  arrowClassName?: string;
  leftArrowClassName?: string;
  rightArrowClassName?: string;
  CenterArrowClassName?: string;
  extensions?: Record<string, any>;
  GamIdval?: string;
}

// Utility to generate Splide breakpoints from props
const getSplideBreakpoints = (
  slidesPerView?: SplideSliderProps["slidesPerView"],
  slidesToScroll?: SplideSliderProps["slidesToScroll"]
) => {
  const breakpoints: Record<number, any> = {};
  const add = (w: number, p?: number, m?: number) => {
    if (p || m) breakpoints[w] = { perPage: p, perMove: m };
  };
  add(1920, slidesPerView?.xxl, slidesToScroll?.xxl);
  add(1401, slidesPerView?.xml, slidesToScroll?.xml);
  add(1280, slidesPerView?.xl, slidesToScroll?.xl);
  add(1100, slidesPerView?.lg, slidesToScroll?.lg);
  add(1023, slidesPerView?.md, slidesToScroll?.md);
  add(850, slidesPerView?.smd, slidesToScroll?.smd);
  add(768, slidesPerView?.ssm, slidesToScroll?.ssm);
  add(576, slidesPerView?.sm, slidesToScroll?.sm);
  add(410, slidesPerView?.xsm, slidesToScroll?.xsm);
  return breakpoints;
};

const Arrow = React.memo(
  ({ direction, className, disabled, ...props }: {
    className?: string;
    disabled?: boolean;
    direction: "prev" | "next";
  } & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous Button" : "Next Button"}
      className={`slider_button slider_button--${direction} ${disabled ? "!bg-[--grey300] !border-[--grey300] !text-[#777] !cursor-not-allowed" : ""} border rounded-full cursor-pointer w-[40px] h-[40px] flex items-center justify-center ${className}`}
      disabled={disabled}
      {...props}
    >
      <span
        className={`text-brandBlack ${direction === "prev" ? "icon-prev-arrow" : "icon-next-arrow"} !text-sm`}
      ></span>
    </button>
  )
);

// pagination Dots

const Pagination = React.memo(
  ({ slideCount, slidesToScroll, selected, className, onClick }: {
    slideCount: number;
    slidesToScroll: number;
    selected: number;
    className?: string;
    onClick: (idx: number) => void;
  }) => {
    const dotCount = Math.ceil(slideCount / slidesToScroll);
    return (
      <div className={`slider_dots flex gap-[8px] items-center ${className || ""}`}>
        {Array.from({ length: dotCount }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`slide ${idx}`}
            onClick={() => onClick(idx * slidesToScroll)}
            className={`slider_dot ${selected !== idx ? "bg-grey300" : "slider_dot--selected bg-brandSecondary w-[24px] h-[12px] rounded-[20px]"} w-[12px] h-[12px] rounded-full transition-all duration-150 ease-in-out`}
          />
        ))}
      </div>
    );
  }
);

// splide slider
const SplideSlider: React.FC<SplideSliderProps> = ({
  className = "",
  slidesPerView = { base: 1 },
  slidesToScroll = { base: 1 },
  options = {},
  showControls = true,
  isShowArrow = true,
  isCenterArrow = true,
  slideClassName = "slider_slide items-stretch tab",
  children,
  GamIdval,

  // New class props
  wrapperClassName = "",
  rowClassName = "",
  viewportClassName = "",
  containerClassName = "",
  controlsClassName = "",
  buttonsClassName = "",
  paginationClassName = "",
  arrowClassName = "",
  leftArrowClassName = "",
  rightArrowClassName = "",
  CenterArrowClassName = "",
  carouselData,
  bannerKey,
}) => {
  const [selected, setSelected] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(false);
  const splideRef = useRef<any>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const { uid: Uid, isLoading: isloading } = useAppSelector(
    (state) => state.gigyaslice
  );
  const viewedBannersRef = useRef<Set<number>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  const slides = useMemo(
    () =>
      React.Children.map(children, (child) => (
        <SplideSlide className={slideClassName}>{child}</SplideSlide>
      )),
    [children, slideClassName]
  );

  useEffect(() => {
    if (splideRef.current) {
      setSlideCount(splideRef.current.splide.length);
    }
  }, [children]);

  const onMove = useCallback((splide: any) => {
    setSelected(splide.index);
  }, []);

  const handlePrevClick = useCallback(() => splideRef.current?.splide.go("<"), []);
  const handleNextClick = useCallback(() => splideRef.current?.splide.go(">"), []);

  const togglePlayBack = useCallback(() => {
    const autoplay = splideRef.current?.splide?.Components?.Autoplay;
    if (!autoplay) return;

    if (isPlaying) {
      autoplay.pause();
      setIsPlaying(false);
      setUserPaused(true);
    } else {
      autoplay.play();
      setIsPlaying(true);
      setUserPaused(false);
    }
    // setIsPlaying(!isPlaying);
  }, [isPlaying]);

  useEffect(() => {
    if (!bannerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const autoplay = splideRef.current?.splide?.Components?.Autoplay;
        if (!autoplay) return;
        setIsBannerVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          if (!isPlaying && !userPaused) {
            autoplay.play();
            setIsPlaying(true);
          }
        } else {
          if (isPlaying) {
            autoplay.pause();
            setIsPlaying(false);
          }
        }
      },
      {
        root: null,
        threshold: 0,
      }
    );

    observer.observe(bannerRef.current);
    return () => {
      observer.disconnect();
    };
  }, [isPlaying, userPaused]);



  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    if (isPlaying) {
      const autoplay = splideRef.current?.splide?.Components?.Autoplay;
      if (autoplay) autoplay.pause();
    }
  }, [isPlaying]);
  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    if (isPlaying) {
      const autoplay = splideRef.current?.splide?.Components?.Autoplay;
      if (autoplay) autoplay.play();
    }
  }, [isPlaying]);

  const splideOptions = useMemo(() => ({
    type: options.loop ? "loop" : "slide",
    perPage: slidesPerView.base,
    perMove: slidesToScroll.base,
    arrows: false,
    pagination: true,
    drag: options.drag !== false,
    interval: options.interval || 3000,
    speed: 600,
    easing: "ease",
    lazyLoad: options.lazyLoad || false,
    ...options,
    autoplay: true,
    breakpoints: getSplideBreakpoints(slidesPerView, slidesToScroll),
  }), [options, slidesPerView, slidesToScroll]);

  const shouldShowControls = showControls && slideCount > 1;
  const currentSlidesToScroll = slidesToScroll.base || 1;
  const isAtStart = selected === 0;
  const isAtEnd = selected >= slideCount - currentSlidesToScroll;


  useEffect(() => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    if (!isBannerVisible) return;

    if (bannerKey) {
      try {
        if (!isloading) {
          if (!carouselData || carouselData.length === 0) return;

          const currentBanner = carouselData[selected];
          if (currentBanner?.gamId === GamIdval) return;

          if (!viewedBannersRef?.current?.has(selected)) {
            addDataLayer({
              event: "banner_view",
              click_text: currentBanner?.imagealt || "default",
              click_url: `${selected + 1}`,
              page_title: document.title,
            });
            sendSalesforceInteraction({
              name: "homepage_view",
              banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
              isAnonymous: Uid ? 0 : 1,
              gigyaUid: Uid,
              text: currentBanner?.imagealt || "default",
              section: "banner",
              utmSource: getUTMParameter("utm_source"),
              utmMedium: getUTMParameter("utm_medium"),
              utmCampaign: getUTMParameter("utm_campaign"),
            });
            viewedBannersRef?.current?.add(selected);
          }
        }
      } catch (error) {
        console.error("Error in EmblaSlider:", error);
      }
    }
  }, [selected, carouselData, bannerKey, isLoaded, isloading, isBannerVisible]);


  useEffect(() => {
    const patchAllPaginationButtons = () => {
      const allPaginationButtons = document.querySelectorAll<HTMLButtonElement>('.splide__pagination__page');
      allPaginationButtons.forEach((button) => {
        button.setAttribute('tabindex', '0');
      });
    };
    patchAllPaginationButtons();
    const observer = new MutationObserver(() => {
      patchAllPaginationButtons();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={bannerRef}
      className={`slider_wrapper ${className} ${wrapperClassName}`.trim()}
    >
      <div className={`slider_row ${rowClassName}`.trim()}>
        <div className={`slider_viewport relative ${viewportClassName}`.trim()}>

          <div className="relative [&_.is-initialized>div]:select-text"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}>
            {isCenterArrow && (
              <div className={`absolute arrowmain left-0 top-0 h-full w-[90px] xl:w-[110px] 5xl:w-[130px] 7xl:w-[180px] z-[2] flex items-center justify-start before:absolute before:w-[90px] xl:before:w-[110px] 7xl:before:w-[180px] before:h-full before:top-0 before:-z-10 before:bg-blackgradientleft before:left-0 ${CenterArrowClassName}`}>
                <Arrow
                  direction="prev"
                  onClick={handlePrevClick}
                  disabled={isAtStart && !options.loop}
                  className={`ml-[15px] 6xl:ml-6 z-9 border-[--brandWhite] bg-[--brandWhite] ${arrowClassName} ${leftArrowClassName}`.trim()}
                />
              </div>
            )}

            <Splide
              ref={splideRef}
              options={splideOptions}
              className={`slider_container ${containerClassName}`}
              onMoved={onMove}
              onMounted={(splide: any) => {
                setTimeout(() => {
                  splide.Components.Autoplay?.play();
                }, 0);
              }}
            >
              {slides}
            </Splide>
            {isCenterArrow && (
              <div className={`absolute arrowmain right-0 top-0 h-full  w-[90px] xl:w-[110px] 5xl:w-[150px] z-[2] flex items-center justify-end  before:absolute before:w-[90px] xl:before:w-[110px] 5xl:before:w-[150px] before:h-full before:top-0 before:-z-10 before:bg-blackgradientright before:right-0 ${CenterArrowClassName}`}>
                <Arrow
                  direction="next"
                  onClick={handleNextClick}
                  disabled={isAtEnd && !options.loop}
                  className={`mr-[15px] 6xl:mr-6 z-50 border-[--brandWhite] bg-[--brandWhite] ${arrowClassName} ${rightArrowClassName}`}
                />
              </div>
            )}
          </div>

          {/* bottom arrow +  */}
          {shouldShowControls && (
            <div
              className={`flex items-center justify-center gap-3 mt-4 ${paginationClassName}`}
            >
              <button
                type="button"
                onClick={togglePlayBack}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                aria-label={isPlaying ? "Pause Slider" : "Play Slider"}
                className="px-1.5 py-1 border-r flex items-center justify-center h-[24px] mt-[-4px]"
              >
                <span className={`w-[24px] h-[24px] text-brandSecondary ${isPlaying ? "icon-pause text-[20px] mb-[8px]" : "icon-play text-[24px] mb-[12px]"}`}></span>
              </button>
              <div
                className="py-[18px]"
                style={{ marginRight: `${slideCount * 20}px` }}
              >
                <ul className="splide__pagination flex gap-2" />
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default SplideSlider;


export function OffersCarousalSkeleton({ className }: any) {
  return (
    <div
      className={`flex gap-6 w-full overflow-hidden ${className ? className : ""}`}
    >
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className={`flex flex-col rounded-2xl overflow-hidden shadow animate-pulse bg-white w-full max-w-[220px] shrink-0`}
        >
          <div className="h-6 bg-gray-300 rounded-t-2xl"></div>
          <div className="h-4 bg-gray-300 rounded w-[40%] mt-3 mx-3"></div>

          <div className="relative p-4">
            <div className="pt-[56.25%] bg-gray-300"></div>
            <div className="absolute top-0 right-2 h-10 w-10 bg-gray-300 rounded-full"></div>
            <div className="absolute bottom-0 right-2 h-10 w-20 bg-gray-300 rounded-lg"></div>
          </div>

          <div className="flex flex-col gap-2 p-4 bg-[#f4f4f4] mt-3">
            <div className="h-4 bg-gray-300 rounded w-full"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded w-5/6"></div>
          </div>

          <div className="flex justify-center items-center py-2 bg-gray-100 border-t border-gray-300">
            <div className="mx-6 h-5 w-full bg-gray-300 rounded-full"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
