"use client";

import { NextStep, useNextStep,Tour } from "nextstepjs";
import { usePathname, useSearchParams } from "next/navigation";
import {
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import CustomGuideCard from "./guides/GuideCard";
import { manageListGuide } from "@/guide/guides/manageListGuide";
import { dashboardGuide } from "./guides/dashboardGuide";
import { flyerGuide } from "./guides/flyerGuide";
import { recipeListGuide } from "./guides/recipeListGuide";
import { recipeDeatailGuide } from "./guides/recipeDeatailGuide";
import { offersGuide } from "./guides/offersGuide";
import { recipesGuide } from "./guides/recipesGuide";
import { searchGuide } from "./guides/searchGuide";
import { productGuide } from "./guides/productGuide";
import { manageListFilterGuide } from "./guides/manageFiters";
import { mealPlanGuide } from "./guides/mealPlanGuide";
import { fetchAemContent } from "@/services/aem";
import { AEM_DATA_PATH } from "@/utils/constant";

const guidePaths: { path: string; exact: boolean }[] = [
  { path: "/manage-list", exact: false },
  { path: "/flyer", exact: true },
  { path: "/recipes/my-recipe-lists", exact: true },
  { path: "/offers", exact: true },
  { path: "/recipes", exact: false }, // exact only
  { path: "/products", exact: false }, // allow /products/*
  { path: "/recipes/meal-plan", exact: true }, // allow /products/*
  { path: "/", exact: true },
];

export default function TourManager({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [filteredSteps, setFilteredSteps] = useState<any>([]);
  const { startNextStep } = useNextStep();
  const { loggedIn: userLoggedIn } = useAppSelector(
    (state) => state.gigyaslice
  );
  const [windowWidth, setWindowWidth] = useState(0);
  const [OnetrustOpt, setOnetrustOpt] = useState("");


  // ==============>>>AEM data>>>>==============
  const [guidanceData, setGuidanceData] = useState(null);
  const [isActiveguidance, setIsActiveguidance] = useState(false);
  const fetchAemData = async () => {
    try {
      const guidanceAemData: any = await fetchAemContent(AEM_DATA_PATH.GUIDANCE_DETAILS);
      const data = guidanceAemData?.data?.sobeysGuidanceTextList?.items?.[0];
      setGuidanceData(data);
      setIsActiveguidance(data?.isActive || true);
    } catch (error) {
      console.log("error during AemData fetch", error);
    }
  };
  useEffect(() => {
    fetchAemData();
  }, []);
  // ==============>>>AEM data>>>>==============

  const observer = new MutationObserver(() => {
    const groups = window.OnetrustActiveGroups;
    setOnetrustOpt(groups);
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
  // initializing OneTrust consent handling  (for delay  to load tour manager)
  const [oneTrustConsent, setOneTrustConsent] = useState<boolean>(false);
  function initConsentHandling() {
    if (typeof (window as any).OneTrust !== "undefined") {
      (window as any).OneTrust.OnConsentChanged(function () {
        // if ((window as any)?.OnetrustActiveGroups?.includes("C0002")) {
        setOneTrustConsent(true);
        // }
      });

      if ((window as any)?.OnetrustActiveGroups?.includes("C0002")) {
        setOneTrustConsent(true);
      }
    }
  }
  (window as any).OptanonWrapper = function () {
    initConsentHandling();
  }; //end

  useEffect(() => {
    (window as any).OptanonWrapper = () => {
      initConsentHandling();
    };
  }, [OnetrustOpt]);

  const getCompletedTours = (): string[] => {
    try {
      return JSON.parse(localStorage.getItem("completed_tours") || "[]");
    } catch {
      return [];
    }
  };

  const markTourComplete = (tourId: string) => {
    const completed = getCompletedTours();
    if (!completed.includes(tourId)) {
      localStorage.setItem(
        "completed_tours",
        JSON.stringify([...completed, tourId])
      );
    }
  };

  const isVisible = (el: HTMLElement) =>
    !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);

  const filterStepsBySelector = (guide: any[]): any[] => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;

    return guide.map((tour) => ({
      ...tour,
      steps: tour.steps.filter((step: any) => {
        if (!step.selector) return true;
        const el = document.querySelector(step.selector) as HTMLElement;
        return el && isVisible(el) && (!isMobile || !step?.hideOnMobile);
      }),
    }));
  };

  const initializeTour = (
    guide: any[],
    id: string,
    retryCount = 0,
    maxRetries = 10
  ) => {
     if(guide?.[0].isActive){
    const filtered = filterStepsBySelector(guide);
    const hasSteps = filtered.some((g) => g.steps.length > 0);
    const alreadyCompleted = getCompletedTours().includes(id);

    if (hasSteps && !alreadyCompleted) {
      document.body.classList.add("custom-guide-active");
      window.dispatchEvent(new Event("guide-activated"));
      setFilteredSteps(filtered);
      startNextStep(id);
    } else {
      document.body.classList.remove("custom-guide-active");
      document.body.classList.remove("active_flyer");
      if (retryCount < maxRetries) {
        setTimeout(() => initializeTour(guide, id, retryCount + 1), 500);
      } else {
        console.warn(`${id}: No valid selectors found after max retries.`);
      }
    }
  }
  };

  const retryRecipesTour = (pathname: string) => {
    let retryCount = 0;
    const maxRetries = 10;

    const tryStart = () => {
      const favoriteElement = document.getElementById("recipe_favorite_0");
      const detailElement = document.getElementById("create_new_recipeList");

      if (pathname === "/recipes" && favoriteElement && guidanceData) {
        initializeTour(recipesGuide(guidanceData), "recipesTour");
      } else if (pathname.startsWith("/recipes/") && detailElement && guidanceData) {
        initializeTour(recipeDeatailGuide(guidanceData), "recipeDetailTour");
      } else if (retryCount < maxRetries) {
        retryCount++;
        setTimeout(tryStart, 500);
      } else {
        console.warn("Tour elements not found after max retries.");
      }
    };

    tryStart();
  };

  useEffect(() => {
    if (oneTrustConsent) {
      document.body.classList.remove("custom-guide-active");
      const completedTours = getCompletedTours();
      const start = (guideFn: (data: any) => any[], id: string) => {
        const guide = guideFn(guidanceData);
      if(guide?.[0].isActive){
        const filtered = filterStepsBySelector(guide);
        const hasSteps = filtered.some((g) => g.steps.length > 0);
        const alreadyCompleted = completedTours.includes(id);
        if (hasSteps && !alreadyCompleted) {
          document.body.classList.add("custom-guide-active");
          window.dispatchEvent(new Event("guide-activated"));
          if (id === "flyerTour") {
            document.body.classList.add("active_flyer");
          }
          setFilteredSteps(filtered);
          startNextStep(id);
        } else {
          document.body.classList.remove("custom-guide-active");
          document.body.classList.remove("active_flyer");
        }
      }
      };

      const timeoutId = setTimeout(() => {
        switch (true) {
          case pathname === "/" && window.location.href.includes("?query="):
            setTimeout(() => {
              start(searchGuide, "searchTour");
            }, 1500);
            break;
          case pathname === "/":
            start(dashboardGuide, "welcome_to_sobeys");
            break;
          case pathname === "/manage-list":
            start(manageListGuide, "manageList");
            break;

          case pathname.startsWith("/manage-list"):
            start(manageListFilterGuide, "manageListFilter");
            break;

          case pathname === "/flyer":
            start(flyerGuide, "flyerTour");
            break;

          case pathname === "/recipes/my-recipe-lists":
            start(recipeListGuide, "recipeListTour");
            break;

          case pathname === "/offers":
            start(offersGuide, "offersTour");
            break;
          case pathname === "/products":
          case /^\/products\/category(\/[^/]+)?\/?$/.test(pathname):
            setTimeout(() => {
              start(productGuide, "productTour");
            }, 400);
            break;
          case pathname === "/recipes/meal-plan":
            start(mealPlanGuide, "mealPlanTour");
            break;
          case pathname.startsWith("/recipes"):
            setTimeout(() => {
              retryRecipesTour(pathname);
            }, 700);
            break;
        }
      }, 1500);

      return () => clearTimeout(timeoutId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams, userLoggedIn, oneTrustConsent, windowWidth, guidanceData]);

  const handleComplete = (tourName: string | null) => {
    //removing scroll class form body
    document.body.classList.remove("custom-guide-active");
    document.body.classList.remove("active_flyer");
    if (tourName) {
      markTourComplete(tourName);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    // Initial call to set the width on mount
    handleResize();
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const handleSkip = (step: number, tourName: string | null) => {
    if (tourName) {
      markTourComplete(tourName);
    }
    //removing scroll class form body
    document.body.classList.remove("custom-guide-active");
    document.body.classList.remove("active_flyer");
  };

  const scrollElementToCenter = (selector: string) => {
    const tryScroll = (attempt = 0) => {
      const element = document.querySelector(selector) as HTMLElement;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      // If element is off-screen or not visible yet
      const notInView =
        rect.top >= window.innerHeight || rect.bottom <= 0 || rect.height === 0;

      if (notInView && attempt < 10) {
        // Try again after a short delay
        requestAnimationFrame(() => tryScroll(attempt + 1));
        return;
      }

      const elementTop = rect.top + window.pageYOffset;
      const centerOffset =
        elementTop - window.innerHeight / 1.6 + rect.height / 1.6;

      window.scrollTo({
        top: centerOffset,
        behavior: "smooth",
      });
    };

    tryScroll();
  };

  useEffect(() => {
    const originalScrollIntoView = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function () {
      if (this?.id) scrollElementToCenter(`#${this.id}`);
    };
    return () => {
      Element.prototype.scrollIntoView = originalScrollIntoView;
    };
  }, []);

  const shouldShowGuide = guidePaths.some(({ path, exact }) =>
    exact ? pathname === path : pathname.startsWith(path)
  );

  useEffect(() => {
    const selector = filteredSteps?.[0]?.steps?.[0]?.selector;
    if (!selector) return;

    let timeoutId: NodeJS.Timeout;
    let resizeObserver: ResizeObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    const scrollElement = () => {
      const el = document.querySelector(selector) as HTMLElement | null;
      if (el) {
        scrollElementToCenter(selector);
      }
    };

    const scrollOnceWhenReady = () => {
      const el = document.querySelector(selector) as HTMLElement | null;
      if (el) {
        scrollElement();
      } else {
        timeoutId = setTimeout(() => {
          const retryEl = document.querySelector(
            selector
          ) as HTMLElement | null;
          if (retryEl) {
            scrollElementToCenter(selector);
          }
        }, 300);
      }
    };

    // // Attach ad render listeners for current path
    // if (window.googletag?.cmd) {
    //   window.googletag.cmd.push(() => {
    //     window.googletag
    //       .pubads()
    //       .addEventListener("slotRenderEnded", (event: any) => {
    //         setTimeout(() => {
    //           console.log("scroll called after ad load")
    //           scrollElementToCenter(selector);
    //         }, 300);
    //       });
    //   });
    // }

    // MutationObserver: Detect DOM changes that insert or modify the element
    mutationObserver = new MutationObserver(() => {
      const el = document.querySelector(selector);
      if (el) {
        scrollElementToCenter(selector);
        mutationObserver?.disconnect();
      } else {
        scrollOnceWhenReady();
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });

    // Initial scroll attempt after observer is set up
    scrollOnceWhenReady();

    const el = document.querySelector(selector) as HTMLElement | null;

    // ResizeObserver: Re-scroll on element layout/size change
    if (el && "ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(() => {
        scrollElement();
      });
      resizeObserver.observe(el);
    }

    // MutationObserver: Detect DOM changes that insert the element
    mutationObserver = new MutationObserver(() => {
      const el = document.querySelector(selector);
      if (el) {
        scrollElementToCenter(selector);
        mutationObserver?.disconnect();
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (resizeObserver && el) resizeObserver.unobserve(el);
      mutationObserver?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldShowGuide, filteredSteps?.[0]?.steps]);

  //wrapping guide card into wrapper due to extra class
  const CustomGuideCardWrapper = (props: any) => {
    return <CustomGuideCard {...props} guidanceData={guidanceData} />;
  };

  return isActiveguidance && shouldShowGuide && filteredSteps ? (
    <NextStep
      steps={filteredSteps as Tour[]}
      cardComponent={CustomGuideCardWrapper}
      onComplete={handleComplete}
      onSkip={handleSkip}
      scrollToTop={true}
      noInViewScroll={true}
      disableConsoleLogs
      cardTransition={{
        ease: "easeInOut",
        duration: 0.4,
      }}
      onStepChange={(stepIndex: number) => {
        const step = filteredSteps?.[0]?.steps?.[stepIndex];
        if (step?.selector && filteredSteps?.[0]?.tour != "welcome_to_sobeys") {
          scrollElementToCenter(step.selector);
        }
      }}
    >
      {children}
    </NextStep>
  ) : (
    <>{children}</>
  );
}
