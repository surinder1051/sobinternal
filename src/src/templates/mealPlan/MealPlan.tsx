"use client";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { SiteContainer } from "@/components/Container";
import { Box, Text } from "@dxp-feed/ui";
import MealPlanCard from "./_components/MealPlanCard";
import EmblaSlider from "@/components/MealPlanEmblaSlider";
import { Toast } from "@dxp-feed/ui/Toast";
import ToastMessage from "../common/ToastMessage";
import { formatMealPlanDate } from "@/helpers/useCommonFunctions";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { insertAtIndex, removeAtIndex } from "./common/drag";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import {
  selectedCalendarDateAction,
  selectedListRecipesAction,
  setCurrentWeekAction,
  setVisibleDateRangeAction,
  updateMealPlanData,
  updateSeletedMealPlan,
} from "@/utils/redux/mealPlan/mealPlanSlice";
import { setAllMealPlanDataFunc } from "./commonFunctions/mealPlanUtils";
import {
  generateMobileWeekDays,
  generateThreeWeeks,
  generateWeekDays,
  updateNextSlidesData,
  getNextMobileWeekData,
  updatePreviousSlidesData,
  getPreviousMobileWeekData,
  generateMobileWeekFromMonday,
  isDateOutOfMealPlanRange,
  getPreviousSunday,
  debounce,
} from "./common";
import MealPlanNavigaton from "./_components/MealPlanNavigaton";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { memo } from "react";
import YouMayAlsoLikeMealPlan from "./_components/YouMayAlsoLikeMealPlan";
import { updateMealPlanAction } from "@/utils/redux/mealPlan/mealPlanSlice/actions";
import getMessage from "../recipes/common/commonRecipeFunctions/getAemMessage";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import { setMessages as setMealPlanMessages } from "@/utils/redux/mealPlan/mealPlanSlice";

import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";

import {
  setAemData,
  setAemMealPlanData,
  setAemMealPlanPopupData,
} from "@/utils/redux/recipes/aemContentSlice";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import {
  mealPlanDefautMessage,
  mealPlanPageData,
} from "@/utils/aemDefaultData";
import MealPlanRecipeCard from "./_components/MealPlanRecipeCard";
import MealPlanLoginPopup from "./_components/MealPlanLoginPopup";
import Link from "@/components/Link";
import Loader from "@/components/Loader";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { useGigyaToken } from "../recipes/common/commonRecipeFunctions/getGigyaToken";
import useRecipes from "../recipes/common/commonRecipeFunctions/getRecipes";
import { getISOWeek } from "date-fns";
import { MEALS_LIMIT } from "@/utils/constant";
const breadcrumbList: any = [
  { text: "Home", href: "/" },
  { text: "Recipes", href: "/recipes" },
  { text: "Meal Planner", href: "" },
];

/**
 * MealPlan Component
 * This component manages and displays meal plan.
 */
const MealPlan = () => {
  const isOnline = useNetwork();
  const [activeId, setActiveId] = useState(null);
  const [curentActiveId, setcurentActiveId] = useState<any>(null);
  const [recipeCardLoading, setRecipeCardLoading] = useState<boolean>(true);
  const totalItems = 21;
  const itemsPerSlide = 7;
  const [currentSlide, setCurrentSlide] = useState<any>(1);
  const { uid: Uid, isLoading } = useAppSelector((state) => state.gigyaslice);
  const mealPlanData: any = useAppSelector((state) => state.MealPlan);
  const visibleDateRange: any = mealPlanData?.visibleDateRange;
  const [items, setItems] = useState<Record<string, any[]>>(mealPlanData);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [isDraggingBlocked, setIsDraggingBlocked] = useState(false);

  const toastMessage = useAppSelector((state) => state.toastMessageSlice);
  const dispatch = useAppDispatch();
  const gigyaToken = useGigyaAccountInfo();
  const { resetLoginParams } = useGigyaToken();

  const selectedCalendarDate = mealPlanData.selectedCalendarDate;
  const [threeWeeks, setThreeWeeks] = useState<any[]>([]);
  const [mobileWeek, setMobileWeek] = useState<any[]>([]);
  const [updateData, setUpdateData] = useState<any>(null);
  const [daysOfWeek, setDaysOfWeek] = useState<any[]>(
    mealPlanPageData[0]?.daysOfWeek ?? []
  );
  const [showMessage, setShowMessage] = useState({
    destination: "",
    alredyExist: false,
    limitExceed: false,
  });
  const getFormattedDate = (date: Date) => {
    const dateNumber = date?.getDate(); // the actual day (e.g. 20)
    const weekNumber = getISOWeek(date); // ISO week number (e.g. 34)
    return `${dateNumber}-${weekNumber}`;
  };
  const { aemMealPlanData: aemMealPlanData, aemRecipeModelData: aemModalData } =
    useAppSelector((state) => state.AemModalSlice);
  const { messages: MESSAGE } = useAppSelector(
    (state) => state.mealPlanMessageSlice
  );

  const startDate = new Date(visibleDateRange.startDate);
  startDate.setDate(startDate.getDate() - 1); // Day before the visible start date

  const endDate = new Date(visibleDateRange.endDate);

  endDate.setDate(endDate.getDate() + 2); // Day after the visible end date

  const windowWidth = useMediaQuery();
  const isMobileTablet = windowWidth !== null && windowWidth <= 1199;
  /**
   *  Update daysOfWeek only when AEM data arrives and it's different
   */
  useEffect(() => {
    const newDaysOfWeek = aemMealPlanData?.daysOfWeek;
    if (
      newDaysOfWeek?.length > 0 &&
      JSON.stringify(newDaysOfWeek) !== JSON.stringify(daysOfWeek)
    ) {
      setDaysOfWeek(newDaysOfWeek);
    }
  }, [aemMealPlanData]);
  /**
   * Sets up a resize listener to update the slide configuration and generate
   * a new list of weekdays based on the current screen width.
   */
  useEffect(() => {
    dispatch(selectedCalendarDateAction(getPreviousSunday(new Date())));
    setThreeWeeks(generateWeekDays(new Date(), daysOfWeek));
    setMobileWeek(generateMobileWeekDays(new Date(), daysOfWeek));
  }, [daysOfWeek]);
  /**
   * UseEffect for D&D.
   */

  useEffect(() => {
    const initialItems: Record<string, any[]> = {};
    const weekItems = isMobileTablet ? mobileWeek : threeWeeks;
    weekItems?.forEach((day) => {
      const dateKey = formatMealPlanDate(day?.date);
      initialItems[dateKey] =
        mealPlanData?.mealplanRecipeList?.filter(
          (item: any) => formatMealPlanDate(item?.schedule_date) === dateKey
        ) || [];
    });
    // Compare previous vs current to avoid infinite updates
    const areItemsSame = JSON.stringify(items) === JSON.stringify(initialItems);
    if (!areItemsSame) {
      setItems(initialItems);
    }
  }, [threeWeeks, mobileWeek, Uid, mealPlanData?.mealplanRecipeList]);
  /**
   * UseEffect to fetch AEM Data.
   */
  useEffect(() => {
    const getAllData = async () => {
      const data = await getMessage();
      dispatch(setMessages(data?.successAndErrorMessages));
      dispatch(setAemData(data?.aemData));

      //MealPlan Data
      dispatch(setMealPlanMessages(data?.successAndErrorMessages));
      dispatch(setAemMealPlanData(data?.aemMealPlanData));
      dispatch(setAemMealPlanPopupData(data?.aemMealPlanPopupData));
    };
    void getAllData();
  }, []);

  useRecipes();
  useEffect(() => {
    void fetchAllData();
    if (Uid) {
      setShowLoginPopup(false);
    } else {
      if (!isLoading) {
        setShowLoginPopup(true);
      }
    }
  }, [Uid, isLoading]);
  /**
   * Updates the visible date range's start and end dates to redux
   * based on the current slide index and items per slide for desktop.
   *
   */
  const updateVisibleDateRange = useCallback(
    (daysArray: any[]) => {
      if (!Array.isArray(daysArray) || daysArray.length === 0) return;

      const startIndex = currentSlide * itemsPerSlide;
      const endIndex = startIndex + itemsPerSlide;

      const startDate = daysArray[startIndex]?.formatedDate;
      const endDate = daysArray[endIndex - 1]?.formatedDate;
      dispatch(
        setVisibleDateRangeAction({
          startDate,
          endDate,
        })
      );
    },
    [currentSlide, dispatch]
  );
  /**
   * Updates the visible date range's start and end dates to redux
   * based on the current slide index and items per slide for mobile.
   */
  const updateMobileVisibleDateRange = useCallback(
    (weekData: any[]) => {
      if (!Array.isArray(weekData) || weekData.length === 0) return;

      const startDate = weekData[0]?.formatedDate;
      const endDate = weekData[weekData.length - 1].formatedDate;

      dispatch(
        setVisibleDateRangeAction({
          startDate,
          endDate,
        })
      );
    },
    [currentSlide, dispatch]
  );

  /*
   * Function to compare previous and current threeWeeks.
   */
  const isSameThreeWeeks = (a: any, b: any) => {
    if (a[0]?.formatedDate !== b[0]?.formatedDate) return false;
    return true;
  };
  /**
   * Fetches meal plan data for the current user.
   */
  const fetchAllData = useCallback(async () => {
    setRecipeCardLoading(true);
    try {
      if (Uid) {
        const { idToken: token } = await gigyaToken();
        await setAllMealPlanDataFunc(Uid, dispatch, token);
      }
    } catch (error) {
      console.error("Error fetching meal plan data:", error);
    } finally {
      setRecipeCardLoading(false);
    }
  }, [Uid, dispatch]);

  // Stores the previous value of weeks data to compare changes
  const prevWeeksDataRef: any = useRef<any[]>([]);
  /*
   * Function to fetch meal plan data for the given three-week period.
   */
  const updateCurrentWeek = useCallback(
    async (WeeksData: any) => {
      try {
        if (Uid) {
          const hasChanged = !isSameThreeWeeks(
            prevWeeksDataRef.current,
            WeeksData
          );
          if (hasChanged) {
            dispatch(setCurrentWeekAction(WeeksData));
            prevWeeksDataRef.current = WeeksData;
          }
        }
      } catch (error) {
        console.error("Error fetching meal plan data:", error);
      }
    },
    [Uid, dispatch]
  );

  /*
   * useEffect hook that fetches meal plan data.
   * - On non-mobile devices, it fetches and updates the visible date range using `threeWeeks`.
   * - On mobile/tablet devices, it uses `mobileWeek` instead.
   */

  useEffect(() => {
    if (!isOnline) networkError();
    if (!isMobileTablet) {
      void updateCurrentWeek(threeWeeks);
      updateVisibleDateRange(threeWeeks);
    } else {
      void updateCurrentWeek(mobileWeek);
      updateMobileVisibleDateRange(mobileWeek);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Uid, isMobileTablet, threeWeeks, currentSlide, mobileWeek]);

  /*
   * Triggers when calendar week is changed and fetches three weeks data according to the week selected.
   */
  useEffect(() => {
    if (!isOnline) networkError();
    if (!selectedCalendarDate) return;

    if (!isMobileTablet) {
      prevWeeksDataRef.current = []; //Enabling refetch for same week in case of new meal plan add from "you may also like".
      const threeWeek = generateThreeWeeks(
        selectedCalendarDate,
        currentSlide,
        daysOfWeek
      );
      setThreeWeeks(threeWeek);
    } else {
      const week = generateMobileWeekFromMonday(
        selectedCalendarDate,
        daysOfWeek
      ); // This will return 7 days starting from adjusted Monday
      setMobileWeek(week);
    }
  }, [selectedCalendarDate]);

  const hasRun = useRef(false);
  useEffect(() => {
    if (!hasRun.current && !isLoading) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      hasRun.current = true;
    }
  }, [isLoading]);

  /*
   * Handles the previous button click.
   * If the current slide is the first one, it fetches data for the previous set of slides
   * and updates the state. Otherwise, it simply moves to the previous slide.
   */
  const prevButton = () => {
    setThreeWeeks((prev: any) => {
      let updatedData: any = [...prev];
      if (currentSlide == 0) {
        const firstItemDate = updatedData[0]?.date; //First Slides First Index
        const result = updatePreviousSlidesData(
          firstItemDate,
          itemsPerSlide,
          daysOfWeek
        );
        updatedData = result;
      }
      return updatedData;
    });

    setCurrentSlide((prev: any) => (prev == 0 ? 2 : prev - 1));
  };

  /*
   * Handles the next button click.
   * If the current slide is the last one, it fetches data for the next set of slides
   * and updates the state. Otherwise, it simply moves to the next slide.
   */
  const nextButton = () => {
    setThreeWeeks((prev) => {
      let updatedData: any = [...prev];
      if (currentSlide == 2) {
        const lastSlidesFirstItemIndex = totalItems - itemsPerSlide;
        const lastSlidesFirstItem = updatedData[lastSlidesFirstItemIndex]?.date; //Last slides First Index
        const result = updateNextSlidesData(
          lastSlidesFirstItem,
          itemsPerSlide,
          daysOfWeek
        );
        updatedData = result;
      }
      return updatedData;
    });
    setCurrentSlide((prev: any) => (prev == 2 ? 0 : prev + 1));
  };

  /*
   * Handles the dot button click on desktop.
   *
   */
  const dotButton = (index: any) => {
    setCurrentSlide(index);
  };

  /*
   * Handles the next button click on mobile.
   * - Calculates the next week's data based on the last date of the current week.
   */
  const nextMobileButton = () => {
    setMobileWeek((prev) => {
      const lastDate = prev[prev.length - 1]?.date;

      const lastDateObj = new Date(lastDate);
      const nextWeek = getNextMobileWeekData(lastDateObj, daysOfWeek);

      return nextWeek;
    });
    setCurrentSlide((prev: any) => (prev == 2 ? 0 : prev + 1));
  };

  /*
   * Handles the previous button click on mobile.
   * - Calculates the previous week's data based on the first date of the current week.
   */
  const prevMobileButton = () => {
    setMobileWeek((prev) => {
      const firstDate = new Date(prev[0]?.date);
      const previousWeek = getPreviousMobileWeekData(firstDate, daysOfWeek);
      return previousWeek;
    });
    setCurrentSlide((prev: any) => (prev == 0 ? 2 : prev - 1));
  };

  const updateMealPlan = async (data: any) => {
    try {
      const { idToken: token } = await gigyaToken();
      if (!token) {
        resetLoginParams();
        return;
      }
      const { meal_plan_id, schedule_date } = data;
      if (!meal_plan_id || !schedule_date) return;

      const mealPlanObject: any = {};
      mealPlanObject.type = "Edit";
      mealPlanObject.meal_plan_id = meal_plan_id;
      mealPlanObject.schedule_date = schedule_date;
      mealPlanObject.token = token;
      const result: any = await dispatch(updateMealPlanAction(mealPlanObject));
      if (result?.payload?.status == 401) {
        resetLoginParams();
        return;
      } else if (result?.payload?.status == 404) {
        console.error("Meal plan not found for drag n drop.");
      } else if (result?.payload?.status == 409) {
        console.error("Meal plan already exists at the drop location.");
      } else if (result?.payload?.status == 200) {
        await dispatch(updateMealPlanData({ id: meal_plan_id, schedule_date }));
      }
      return result;
    } catch (error) {
      console.error("Error saving meal plan:", error);
    }
  };

  //Drag & Drop Starts

  const handleClose = () => {
    dispatch(
      setToastMessage({ message: "", status: "", color: "", messageOf: "" })
    );
  };

  const sensor = isMobileTablet ? TouchSensor : PointerSensor;

  const sensorOptions = {
    activationConstraint: isDraggingBlocked
      ? {
          delay: 999999, // High delay disables drag
          tolerance: 999,
        }
      : isMobileTablet
        ? {
            delay: 250,
            tolerance: 5,
          }
        : undefined,
  };

  const sensors = useSensors(useSensor(sensor, sensorOptions));

  const handleDragStart = (event: any) => {
    setcurentActiveId(event?.active);
    setActiveId(event?.active?.id);
  };

  const activeItem = mealPlanData?.mealplanRecipeList?.find(
    (meal: any) => meal?.id === activeId
  );

  const handleDragCancel = () => {
    setActiveId(null);
  };

  //Add a ref to store the previous state
  const previousItemsRef = useRef<any>(null);

  const debouncedSetItems = useRef(
    debounce((newItems: any) => {
      setItems(newItems);
    }, 1)
  ).current;

  useEffect(() => {
    // Cleanup on unmount
    if (!debouncedSetItems) return;
    return () => {
      debouncedSetItems.cancel();
    };
  }, []);

  //----------Drag over=---=========
  const handleDragOver = ({ active, over }: any) => {
    const overId = over?.id;
    if (!overId) return;
    const initialContainerId =
      curentActiveId?.data?.current?.sortable?.containerId;

    const activeContainer = active?.data?.current?.sortable?.containerId;
    const overContainer =
      over?.data?.current?.sortable?.containerId || over?.id;

    const activeIndex: any = active?.data?.current?.sortable?.index;

    // Avoid moves inside the same container (optional, based on your logic)
    if (activeContainer === overContainer) return;

    const itemObj = items[activeContainer]?.[activeIndex];
    if (!itemObj) return;

    // Calculate the target index
    const calculatedOverIndex =
      overId in items
        ? items[overContainer]?.length
        : over?.data?.current?.sortable?.index;

    const targertFull = items[overContainer]?.length >= 10;

    const ItemexistsOverContainer = items[overContainer]?.some(
      (item: any) =>
        item.recipe_id === itemObj?.recipe_id &&
        item.meal_type_id === itemObj?.meal_type_id
    );
    const ItemexistsInitialContainer = items[initialContainerId]?.some(
      (item: any) =>
        item.recipe_id === itemObj?.recipe_id &&
        item.meal_type_id === itemObj?.meal_type_id
    );
    const visibleStartDate = new Date(visibleDateRange.startDate);
    const visibleEndDate = new Date(visibleDateRange.endDate);
    const overContainerDate = new Date(overContainer);
    const isWithinRange =
      overContainerDate >= visibleStartDate &&
      overContainerDate <= visibleEndDate;

    console.log({ isWithinRange });

    let newItems;

    if (!isWithinRange) {
      if (ItemexistsInitialContainer) {
        return;
      } else {
        newItems = moveBetweenContainers(
          items,
          activeContainer,
          activeIndex,
          initialContainerId,
          calculatedOverIndex,
          itemObj
        );
      }
      return;
    }

    if (targertFull) {
      setShowMessage((prev) => ({
        ...prev,
        destination: overContainer,
        limitExceed: true,
        alredyExist: false,
      }));
      if (ItemexistsInitialContainer) {
        return;
      } else {
        newItems = moveBetweenContainers(
          items,
          activeContainer,
          activeIndex,
          initialContainerId,
          calculatedOverIndex,
          itemObj
        );
      }
    } else if (ItemexistsOverContainer) {
      setShowMessage((prev) => ({
        ...prev,
        destination: overContainer,
        alredyExist: true,
        limitExceed: false,
      }));
      if (ItemexistsInitialContainer) {
        return;
      } else {
        newItems = moveBetweenContainers(
          items,
          activeContainer,
          activeIndex,
          initialContainerId,
          calculatedOverIndex,
          itemObj
        );
      }
    } else {
      setShowMessage((prev) => ({
        ...prev,
        destination: overContainer,
        alredyExist: false,
        limitExceed: false,
      }));
      newItems = moveBetweenContainers(
        items,
        activeContainer,
        activeIndex,
        overContainer,
        calculatedOverIndex,
        itemObj
      );
    }

    debouncedSetItems!(newItems);
  };
  //----------Drag End=---=========
  const handleDragEnd = async ({ active, over }: any) => {
    if (!isOnline) {
      networkError();
      return;
    }
    setIsDraggingBlocked(true);
    const activeContainer = active?.data?.current?.sortable?.containerId;
    const activeIndex: any = active?.data?.current?.sortable?.index;
    const itemObj = items[activeContainer]?.[activeIndex];
    const overContainer =
      over?.data?.current?.sortable?.containerId || over?.id;
    const data = {
      meal_plan_id: itemObj?.id,
      schedule_date: overContainer,
    };
    if (showMessage.limitExceed && showMessage.destination == overContainer) {
      console.log("limit exceed");
      setIsDraggingBlocked(false);
      dispatch(
        setToastMessage({
          message:
            MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_LIMIT_EXCEED ??
            mealPlanDefautMessage[0]?.limitExceededMessage,
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
      setShowMessage((prev) => ({ ...prev, limitExceed: false }));

      return;
    }
    if (showMessage.alredyExist && showMessage.destination == overContainer) {
      console.log("alredyExist");
      setIsDraggingBlocked(false);
      dispatch(
        setToastMessage({
          message:
            MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_ALREADY_EXIST ??
            mealPlanDefautMessage[0]?.mealPlanAlreadyExists,
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
      setShowMessage((prev) => ({ ...prev, alredyExist: false }));
      return;
    }
    if (
      active?.data?.current?.sortable?.containerId ==
      curentActiveId?.data?.current?.sortable?.containerId
    ) {
      setIsDraggingBlocked(false);
      return;
    }
    const activeId = active?.id;
    const overId = over?.id;
    if (!overId || !activeId) {
      setIsDraggingBlocked(false);
      return;
    }
    // Check limit case
    if (items[overContainer]?.length > MEALS_LIMIT) {
      setIsDraggingBlocked(false);
      dispatch(
        setToastMessage({
          message:
            MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_LIMIT_EXCEED ??
            mealPlanDefautMessage[0]?.limitExceededMessage,
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
      setActiveId(null);
      return;
    }

    const visibleStartDate = new Date(visibleDateRange.startDate);
    const visibleEndDate = new Date(visibleDateRange.endDate);
    const overContainerDate = new Date(overContainer);
    const isWithinRange =
      overContainerDate >= visibleStartDate &&
      overContainerDate <= visibleEndDate;

    if (!isWithinRange) {
      setIsDraggingBlocked(false);
      return;
    }

    // Update meal plan
    const response = await updateMealPlan(data);
    if ([409, 404, 500].includes(response?.payload?.status)) {
      setIsDraggingBlocked(false);
      setUpdateData(null);
      setActiveId(null);

      dispatch(
        setToastMessage({
          message:
            response?.payload?.status === 409
              ? (MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_ALREADY_EXIST ??
                mealPlanDefautMessage[0]?.mealPlanAlreadyExists)
              : response?.payload?.status === 404
                ? (MESSAGE?.ERROR_MESSAGE?.DATA_NOT_FOUND ??
                  mealPlanDefautMessage[0]?.dataNotFound)
                : (MESSAGE?.ERROR_MESSAGE?.SERVER_ERROR ??
                  mealPlanDefautMessage[0]?.serverError),
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
      return;
    } else if ([200].includes(response?.payload?.status)) {
      setIsDraggingBlocked(false);
      const responseData = response?.payload?.data;
      const selectedListRecipes = mealPlanData?.selectedMealPlans;
      if (selectedListRecipes?.length > 0) {
        const updatedList = selectedListRecipes?.map((item: any) =>
          item?.id === responseData.id &&
          item?.meal_type_id === responseData?.meal_type_id &&
          item?.recipe_id === responseData?.recipe_id
            ? { ...item, schedule_date: responseData?.schedule_date }
            : item
        );
        dispatch(updateSeletedMealPlan(updatedList));
      }
    }

    // Successful update – clean up
    setIsDraggingBlocked(false);
    previousItemsRef.current = null;
    setUpdateData(null);
    setActiveId(null);
    setShowMessage((prev) => ({
      ...prev,
      alredyExist: false,
      limitExceed: false,
    }));
  };

  const moveBetweenContainers = useCallback(
    (
      items: Record<string, any>,
      activeContainer: string | number,
      activeIndex: number,
      overContainer: string | number,
      overIndex: number,
      item: any
    ) => {
      const updatedItem = {
        ...item,
        schedule_date: new Date(overContainer).toISOString(),
      };
      return {
        ...items,
        [activeContainer]: removeAtIndex(items[activeContainer], activeIndex),
        [overContainer]: insertAtIndex(
          items[overContainer],
          overIndex,
          updatedItem
        ),
      };
    },
    []
  );

  const networkError = () => {
    dispatch(
      setToastMessage({
        message: `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`,
        status: "error",
        messageOf: "meal",
        color: "error",
      })
    );
  };

  const containerRef = useRef<Array<HTMLDivElement | null>>([]);
  const scrollToCard = (containerIndex: number, cardIndex: number) => {
    if (!containerRef.current) return;
    const container = containerRef.current[containerIndex];
    if (!container) return;

    const card = container.children[cardIndex] as HTMLElement;
    if (!card) return;

    const scrollPosition =
      card.offsetTop - container.clientHeight / 2 + card.clientHeight / 2;

    container.scrollTo({
      top: scrollPosition,
      behavior: "smooth",
    });
  };

  if (isLoading || recipeCardLoading) {
    return (
      <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
    );
  }

  return (
    <SiteContainer>
      {toastMessage?.message?.length ? <ToastMessage /> : null}
      <BreadcrumbWrapper breadcrumbList={breadcrumbList} />
      <Text as="h1" className="text-[28px] title-secondary w-full pt-6 pb-2 ">
        {aemMealPlanData?.heading ?? mealPlanPageData[0]?.heading}
      </Text>
      <Text as="p" className="text-[14px]">
        {aemMealPlanData?.description?.plaintext ??
          mealPlanPageData[0]?.description?.plaintext}
      </Text>
      <MealPlanNavigaton />
      {!isMobileTablet ? (
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragCancel={handleDragCancel}
          onDragEnd={handleDragEnd}
          onDragOver={handleDragOver}
        >
          <Box className="flex w-full mb-6">
            <EmblaSlider
              align="center"
              options={{
                loop: true,
                align: "start",
                startIndex: 1,
                watchDrag: false,
              }}
              slidesPerView={{ base: 1, sm: 1, md: 1, lg: 7, xl: 7, xxl: 7 }}
              slidesToScroll={{
                base: itemsPerSlide,
              }}
              nextButtonFun={() => nextButton()}
              PrevButtonFun={() => prevButton()}
              dotButtonFun={(index: any) => dotButton(index)}
              showControls={true}
              thumbnails={false}
              nextBtnClassName="!mx-[8px] !my-[2px]"
              prevBtnClassName="!mx-[8px] !my-[2px]"
              className="group embla_ShopSlider px-0"
              containerClassName="flex flex-col lg:flex-row !ml-[-16px]"
              slideClassName="!pl-[16px]"
              emblaControlsClassName="!mt-0"
              disablePrev={isDateOutOfMealPlanRange(startDate)}
              disableNext={isDateOutOfMealPlanRange(endDate)}
            >
              {threeWeeks?.map((d, i) => {
                //const scheduleDate = formatMealPlanDate(d?.date);
                /*const mealsForDay =
                        mealPlanData?.mealplanRecipeList?.filter(
                          (item: any) =>
                            formatMealPlanDate(item?.schedule_date) === scheduleDate
                        ) || [];*/
                const formattedData = {
                  day: `${d?.day}`,
                  date: d?.date.getDate(),
                  isActive: d?.isActive || false,
                  schedule_date: d?.formatedDate,
                };
                const scheduleDate = formattedData?.schedule_date;
                return (
                  <MealPlanCard
                    key={i}
                    id={scheduleDate}
                    {...formattedData}
                    mealData={items[scheduleDate] || []}
                    recipeCardLoading={recipeCardLoading}
                    childIdx={i}
                    activeId={activeId}
                    activeItem={activeItem}
                    uniqueId={`1-${getFormattedDate(new Date(scheduleDate))}`}
                  />
                );
              })}
            </EmblaSlider>
          </Box>
          <DragOverlay>
            {activeId ? (
              <MealPlanRecipeCard
                activeId={activeId}
                item={activeItem}
                key={activeId}
                dragOverlay
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      ) : (
        <Box className="flex w-full mb-6">
          <EmblaSlider
            align="center"
            options={{
              loop: true,
              align: "start",
              startIndex: 1,
              watchDrag: false,
            }}
            slidesPerView={{ base: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 7 }}
            slidesToScroll={{
              base: 1,
            }}
            nextButtonFun={() => nextMobileButton()}
            PrevButtonFun={() => prevMobileButton()}
            dotButtonFun={(index: any) => dotButton(index)}
            showControls={true}
            thumbnails={false}
            className="group px-0"
            containerClassName="flex"
            viewportClassName="!pr-[6px]"
            disablePrev={isDateOutOfMealPlanRange(startDate)}
            disableNext={isDateOutOfMealPlanRange(endDate)}
          >
            {[...Array(3)].map((_, idx) => {
              return (
                <DndContext
                  key={idx}
                  sensors={sensors}
                  onDragStart={handleDragStart}
                  onDragCancel={handleDragCancel}
                  onDragEnd={handleDragEnd}
                  onDragOver={handleDragOver}
                >
                  <div
                    ref={(el: any) => {
                      if (containerRef.current) {
                        containerRef.current[idx] = el;
                      }
                    }}
                    className="space-y-2 max-h-[500px] custom-scroll overflow-y-auto"
                  >
                    {mobileWeek?.map((d, i) => {
                      const scheduleDate = formatMealPlanDate(d?.date);
                      const formattedData = {
                        day: `${d?.day}`,
                        date: d?.date.getDate(),
                        isActive: d?.isActive || false,
                        schedule_date: d?.formatedDate,
                      };

                      return (
                        <div key={`${idx}-${i}`} className="demo-card">
                          <MealPlanCard
                            key={`${idx}-${i}`}
                            id={scheduleDate}
                            {...formattedData}
                            mealData={items[scheduleDate] || []}
                            childIdx={i}
                            parentIdx={idx}
                            toggleDropdown={scrollToCard}
                            recipeCardLoading={recipeCardLoading}
                            activeId={activeId}
                            activeItem={activeItem}
                            uniqueId={`${idx}-${getFormattedDate(new Date(scheduleDate))}`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </DndContext>
              );
            })}
          </EmblaSlider>
        </Box>
      )}

      <YouMayAlsoLikeMealPlan />

      {showLoginPopup && (
        <MealPlanLoginPopup
          isModalOpen={showLoginPopup}
          label={
            aemMealPlanData?.logInToAddMealsLabel ??
            mealPlanPageData[0]?.logInToAddMealsLabel
          }
          closeModal={() => setShowLoginPopup(false)}
        />
      )}
    </SiteContainer>
  );
};

export default memo(MealPlan);
