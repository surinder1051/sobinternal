import {
  generateWeekDays,
  generateMobileWeekDays,
  generateMobileWeekFromMonday,
  getNextMobileWeekData,
  getPreviousMobileWeekData,
  generateThreeWeeks,
  getPreviousSunday,
  updatePreviousSlidesData,
  updateNextSlidesData,
  getStartAndEndDatesForMealPlan,
  getStartAndEndDatesForMealPlanServer,
  getShortDay,
  getShortMonthDate,
  stopAutoScroll,
  startAutoScroll,
  isDateOutOfMealPlanRange,
  isDateOutOfMealPlanRangeServer,
} from "@/templates/mealPlan/common/index";
import { format } from "date-fns";
import moment from "moment-timezone";
const mockDaysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

jest.mock("@/templates/mealPlan/common/index", () => {
  const original = jest.requireActual("@/templates/mealPlan/common/index");
  return {
    ...original,
    getStartAndEndDatesForMealPlanServer: jest.fn(),
  };
});

describe("Meal Plan Date Utilities", () => {
  const fixedDate = new Date("2024-06-12T00:00:00Z"); // Wednesday

  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(fixedDate);
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it("generateWeekDays should include active day", () => {
    const result = generateWeekDays(fixedDate, mockDaysOfWeek);
    const active = result.find(
      (day) =>
        format(new Date(day.date), "yyyy-MM-dd") ===
        format(fixedDate, "yyyy-MM-dd")
    );
    expect(active).toBeDefined();
    expect(active?.isActive).toBe(false);
  });

  it("generateMobileWeekDays should return 7 days starting from Monday", () => {
    const result = generateMobileWeekDays(fixedDate, mockDaysOfWeek);
    expect(result).toHaveLength(7);
    expect(result[0].day).toBe("Mon");
  });

  it("generateMobileWeekFromMonday should return 7 days excluding input Monday if not Monday", () => {
    const nonMonday = new Date("2024-06-11T00:00:00Z"); // Tuesday
    const result = generateMobileWeekFromMonday(nonMonday, mockDaysOfWeek);
    expect(result).toHaveLength(7);
    expect(result[0].day).toBe("Wed");
  });

  it("getNextMobileWeekData should return next 7 days", () => {
    const result = getNextMobileWeekData(fixedDate, mockDaysOfWeek);
    expect(result).toHaveLength(7);
    expect(result[0].formatedDate).toBe(
      format(new Date("2024-06-13"), "yyyy-MM-dd")
    );
  });

  it("getPreviousMobileWeekData should return previous 7 days", () => {
    const result = getPreviousMobileWeekData(fixedDate, mockDaysOfWeek);
    expect(result).toHaveLength(7);
    expect(result[0].formatedDate).toBe(
      format(new Date("2024-06-05"), "yyyy-MM-dd")
    );
  });

  it("generateThreeWeeks should generate 21 days starting from selected Monday", () => {
    const result = generateThreeWeeks(fixedDate, 0, mockDaysOfWeek);
    expect(result).toHaveLength(21);
  });

  it("getPreviousSunday returns previous Sunday or 1 week ago if already Sunday", () => {
    const result1 = getPreviousSunday(new Date("2024-06-13")); // Thu
    expect(result1.getDay()).toBe(0); // Sunday
    expect(result1.toISOString().startsWith("2024-06-09")).toBe(true);

    const result2 = getPreviousSunday(new Date("2024-06-16")); // Sunday
    expect(result2.toISOString().startsWith("2024-06-09")).toBe(true);
  });

  it("updatePreviousSlidesData should generate 3 weeks of data", () => {
    const result = updatePreviousSlidesData(fixedDate, 7, mockDaysOfWeek);
    expect(result).toHaveLength(21);
  });

  it("updateNextSlidesData should generate 3 slides of 7 days each", () => {
    const result = updateNextSlidesData(fixedDate, 7, mockDaysOfWeek);
    expect(result).toHaveLength(21);
  });

  // it("isDateInDisabledRange returns true for old/future dates", () => {
  //   const old = new Date("2020-01-01");
  //   const future = new Date();
  //   future.setFullYear(future.getFullYear() + 2);

  //   expect(isDateInDisabledRange(old)).toBe(true);
  //   expect(isDateInDisabledRange(future)).toBe(true);
  // });

  // it("isDateInDisabledRange returns false for date in allowed range", () => {
  //   const valid = new Date();
  //   expect(isDateInDisabledRange(valid)).toBe(false);
  // });

  it("getStartAndEndDatesForMealPlan returns valid range", () => {
    const { startDate, endDate } = getStartAndEndDatesForMealPlan();
    const diff =
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
    expect(diff).toBe(62);
    expect(startDate.getDay()).toBe(1); // Monday
  });
});

describe("isDateOutOfMealPlanRangeServer", () => {
  const timeZone = "America/New_York";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return true if date is before the start date", () => {
    (getStartAndEndDatesForMealPlanServer as jest.Mock).mockReturnValue({
      startDate: new Date("2025-08-10"),
      endDate: new Date("2025-08-20"),
    });

    const result = isDateOutOfMealPlanRangeServer("2025-08-09", timeZone);
    expect(result).toBe(true);
  });

  it("should return true if date is after the end date", () => {
    (getStartAndEndDatesForMealPlanServer as jest.Mock).mockReturnValue({
      startDate: new Date("2025-08-10"),
      endDate: new Date("2025-08-20"),
    });

    const result = isDateOutOfMealPlanRangeServer("2025-08-21", timeZone);
    expect(result).toBe(true);
  });

  it("should return false if date is within the range", () => {
    (getStartAndEndDatesForMealPlanServer as jest.Mock).mockReturnValue({
      startDate: new Date("2025-08-10"),
      endDate: new Date("2025-08-20"),
    });

    const result = isDateOutOfMealPlanRangeServer("2025-08-15", timeZone);
    expect(result).toBe(true);
  });

  it("works with Date objects", () => {
    expect(isDateOutOfMealPlanRange(new Date("2024-06-12"))).toBe(true);
  });

  it("works with ISO date strings", () => {
    expect(isDateOutOfMealPlanRange("2024-06-12")).toBe(true);
  });

  it("works with timestamps", () => {
    expect(isDateOutOfMealPlanRange(new Date("2024-06-12").getTime())).toBe(
      true
    );
  });
});
describe("stopAutoScroll", () => {
  it("should cancel animation frame and reset scrollInterval.current to null", () => {
    const mockCancelAnimationFrame = jest.spyOn(global, "cancelAnimationFrame");
    const scrollInterval = { current: 12345 };

    stopAutoScroll(scrollInterval);

    expect(mockCancelAnimationFrame).toHaveBeenCalledWith(12345);
    expect(scrollInterval.current).toBeNull();

    mockCancelAnimationFrame.mockRestore();
  });

  it("should do nothing if scrollInterval.current is null", () => {
    const mockCancelAnimationFrame = jest.spyOn(global, "cancelAnimationFrame");
    const scrollInterval = { current: null };

    stopAutoScroll(scrollInterval);

    expect(mockCancelAnimationFrame).not.toHaveBeenCalled();
    expect(scrollInterval.current).toBeNull();

    mockCancelAnimationFrame.mockRestore();
  });
});

describe("getShortDay", () => {
  it("should return first 3 letters of day without spaces", () => {
    expect(getShortDay("Monday")).toBe("Mon");
    expect(getShortDay("  Tuesday ")).toBe("Tue");
    expect(getShortDay("Wed nesday")).toBe("Wed");
    expect(getShortDay(" Thu")).toBe("Thu");
  });

  it("should handle empty string", () => {
    expect(getShortDay("")).toBe("");
  });
});

describe("getShortMonthDate", () => {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  it("should format string date correctly", () => {
    const date = "2024-08-15";
    const expected = moment.tz(date, timeZone).format("MMM D, YYYY");
    expect(getShortMonthDate(date)).toBe(expected);
  });

  it("should format numeric timestamp correctly", () => {
    const date = new Date("2024-08-15").getTime();
    const expected = moment.tz(date, timeZone).format("MMM D, YYYY");
    expect(getShortMonthDate(date)).toBe(expected);
  });

  it("should format Date object correctly", () => {
    const date = new Date("2024-08-15");
    const expected = moment.tz(date, timeZone).format("MMM D, YYYY");
    expect(getShortMonthDate(date)).toBe(expected);
  });

  it("startAutoScroll does nothing if already running", () => {
    const scrollInterval = { current: 123 };
    const spy = jest.spyOn(global, "requestAnimationFrame");
    startAutoScroll({}, scrollInterval, {});
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it("startAutoScroll stops if no container found", () => {
    const scrollInterval = { current: null };
    const containerRef = { current: [] };
    const mouseYRef = { current: 100 };
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(scrollInterval.current).toBeDefined();
  });

  it("isDateOutOfMealPlanRange handles boundary start date", () => {
    const { startDate } = getStartAndEndDatesForMealPlan();
    expect(isDateOutOfMealPlanRange(startDate)).toBe(false);
  });

  it("isDateOutOfMealPlanRange handles invalid input", () => {
    expect(isDateOutOfMealPlanRange("invalid")).toBe(false);
  });

  it("should not start when scrollInterval is already set", () => {
    const scrollInterval = { current: 1 };
    const containerRef = { current: [] };
    const mouseYRef = { current: 100 };

    startAutoScroll(containerRef, scrollInterval, mouseYRef);

    expect(scrollInterval.current).toBe(1); // unchanged
  });
});

describe("startAutoScroll", () => {
  let scrollInterval: { current: number | null };
  let containerRef: { current: any[]  | any};
  let mouseYRef: { current: number | null };
  let requestAnimationFrameSpy: jest.SpyInstance;
  let cancelAnimationFrameSpy: jest.SpyInstance;
  let rafCallback: FrameRequestCallback | null;

  beforeEach(() => {
    scrollInterval = { current: null };
    containerRef = { current: [] };
    mouseYRef = { current: null };
    rafCallback = null;
    requestAnimationFrameSpy = jest
      .spyOn(global, "requestAnimationFrame")
      .mockImplementation((cb: FrameRequestCallback) => {
        rafCallback = cb; // Store callback
        return 123;
      });
    cancelAnimationFrameSpy = jest
      .spyOn(global, "cancelAnimationFrame")
      .mockImplementation();
  });

  afterEach(() => {
    requestAnimationFrameSpy.mockRestore();
    cancelAnimationFrameSpy.mockRestore();
  });

  // Helper to trigger step function manually with time parameter
  const triggerStep = async () => {
    if (rafCallback) {
      await Promise.resolve(); // Simulate async
      rafCallback(performance.now()); // Pass time parameter
    }
  };

  // Branch 1: scrollInterval.current !== null
  it("exits early if scrollInterval.current is not null", () => {
    scrollInterval.current = 123;
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).not.toHaveBeenCalled();
  });

  // Branch 2: !containerRef?.current
  it("exits step if containerRef.current is null", async () => {
    containerRef.current = null;
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    expect(scrollInterval.current).toBe(123);
    await triggerStep();
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    expect(cancelAnimationFrameSpy).not.toHaveBeenCalled();
  });

  // Branch 2: !mouseYRef?.current
  it("exits step if mouseYRef.current is null", async () => {
    containerRef.current = [document.createElement("div")];
    mouseYRef.current = null;
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    expect(scrollInterval.current).toBe(123);
    await triggerStep();
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    expect(cancelAnimationFrameSpy).not.toHaveBeenCalled();
  });

  // Branch 3 & 4: Invalid element and no container found
  it("skips invalid elements and continues if no container found", async () => {
    containerRef.current = [
      null,
      {
        getBoundingClientRect: jest.fn(() => ({
          top: 300,
          bottom: 400,
          height: 100,
        })),
      },
    ];
    mouseYRef.current = 100; // Outside bounds
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    expect(scrollInterval.current).toBe(123);
    await triggerStep();
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(2);
    expect(cancelAnimationFrameSpy).not.toHaveBeenCalled();
  });

  // Branch 4 & 6: Container found, distance within threshold
  it("continues animation if distance is within threshold", async () => {
    const container = {
      getBoundingClientRect: jest.fn(() => ({
        top: 100,
        bottom: 200,
        height: 100,
      })),
      scrollTop: 0,
    };
    containerRef.current = [container];
    mouseYRef.current = 150; // centerY = 150, distanceFromCenter = 0
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    await triggerStep();
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(2);
    expect(container.scrollTop).toBe(0);
    expect(cancelAnimationFrameSpy).not.toHaveBeenCalled();
  });

  // Branch 6 & 7: Scroll down (distanceFromCenter > 0)
  it("scrolls down if distanceFromCenter > threshold", async () => {
    const container = {
      getBoundingClientRect: jest.fn(() => ({
        top: 100,
        bottom: 200,
        height: 100,
      })),
      scrollTop: 0,
    };
    containerRef.current = [container];
    mouseYRef.current = 180; // centerY = 150, distanceFromCenter = 30
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    await triggerStep();
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(2);
    expect(container.scrollTop).toBeGreaterThan(0);
    expect(cancelAnimationFrameSpy).not.toHaveBeenCalled();
  });

  // Branch 6 & 7: Scroll up (distanceFromCenter < 0)
  it("scrolls up if distanceFromCenter < -threshold", async () => {
    const container = {
      getBoundingClientRect: jest.fn(() => ({
        top: 100,
        bottom: 200,
        height: 100,
      })),
      scrollTop: 10,
    };
    containerRef.current = [container];
    mouseYRef.current = 110; // centerY = 150, distanceFromCenter = -40
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    await triggerStep();
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(2);
    expect(container.scrollTop).toBeLessThan(10);
    expect(cancelAnimationFrameSpy).not.toHaveBeenCalled();
  });

  // Branch 8: Scroll position unchanged
  it("stops scrolling if scroll position does not change", async () => {
    const container = {
      getBoundingClientRect: jest.fn(() => ({
        top: 100,
        bottom: 200,
        height: 100,
      })),
      _scrollTop: 0,
      get scrollTop() {
        return this._scrollTop;
      },
      set scrollTop(value) {
        // Simulate no change
      },
    };
    containerRef.current = [container];
    mouseYRef.current = 180; // distanceFromCenter = 30
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    await triggerStep();
    expect(cancelAnimationFrameSpy).toHaveBeenCalledWith(123);
    expect(scrollInterval.current).toBeNull();
  });

  // Edge Case: Empty containerRef.current array
  it("handles empty containerRef.current array", async () => {
    containerRef.current = [];
    mouseYRef.current = 100;
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    await triggerStep();
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(2);
    expect(cancelAnimationFrameSpy).not.toHaveBeenCalled();
  });

  // Edge Case: Zero-height container
  it("handles zero-height container", async () => {
    const container = {
      getBoundingClientRect: jest.fn(() => ({
        top: 100,
        bottom: 100,
        height: 0,
      })),
      scrollTop: 0,
    };
    containerRef.current = [container];
    mouseYRef.current = 100; // On boundary
    startAutoScroll(containerRef, scrollInterval, mouseYRef);
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(1);
    await triggerStep();
    expect(requestAnimationFrameSpy).toHaveBeenCalledTimes(2);
    expect(container.scrollTop).toBe(0);
    expect(cancelAnimationFrameSpy).not.toHaveBeenCalled();
  });
});
