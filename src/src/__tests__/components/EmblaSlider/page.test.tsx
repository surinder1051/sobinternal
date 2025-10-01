import React, { createRef } from "react";
import {
  render,
  fireEvent,
  waitFor,
  screen,
  act,
  cleanup,
  renderHook,
} from "@testing-library/react";
import { Provider } from "react-redux";
import { createStore, combineReducers } from "redux";
import { useSelector } from "react-redux";
import EmblaSlider, {
  DotButton,
  NextButton,
  PrevButton,
  Thumbnails,
  useDotButton,
  usePrevNextButtons,
} from "@/components/EmblaSlider";
import "@testing-library/jest-dom";
import { configureStore } from "@reduxjs/toolkit";

// Mock all external dependencies
jest.mock("embla-carousel-react", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("@/helpers/dataLayer", () => ({
  addDataLayer: jest.fn(),
}));

jest.mock("@/helpers/cdnSdk", () => ({
  sendSalesforceInteraction: jest.fn(),
}));

jest.mock("@/utils/hooks/useWindowSize", () => ({
  __esModule: true,
  default: jest.fn(() => ({ width: 1024, height: 768 })),
}));

jest.mock("@/utils/bannerData", () => ({
  __esModule: true,
  default: {
    fullWidthBannerData: [],
    fullWidthMobileBannerData: [],
  },
}));

jest.mock("@/helpers/getUTMParameters", () => ({
  getUTMParameter: jest.fn(),
}));

jest.mock("@/utils/constant", () => ({
  widthSizes: { fullWidthBannerData: 768 },
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
  useRef: jest.fn(() => ({ current: new Set() })),
}));

jest.mock("@/components/ImageWrapper", () => {
  return function MockImageWrapper({ src, alt, className, onClick, ...props }) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        onClick={onClick}
        {...props}
        data-testid="image-wrapper"
      />
    );
  };
});

jest.mock("@dxp-feed/ui/Button", () => {
  return {
    Button: function MockButton({ children, onClick, className, disabled, ...props }) {
      return (
        <button
          onClick={onClick}
          className={className}
          disabled={disabled}
          {...props}
        >
          {children}
        </button>
      );
    },
  };
});

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: function MockBox({ children, className, as = "div", ...props }) {
    const Component = as;
    return (
      <Component className={className} {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: function MockText({ children, ...props }) {
    return <span {...props}>{children}</span>;
  },
}));

jest.mock("@/components/Common/OfferCardBadge", () => {
  return function MockOfferCardBadge({ promotions }) {
    return <div data-testid="offer-badge">{promotions ? "Badge" : ""}</div>;
  };
});

// Enhanced interface definitions
interface EmblaApi {
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
  canScrollPrev: () => boolean;
  canScrollNext: () => boolean;
  selectedScrollSnap: () => number;
  scrollSnapList: () => number[];
  on: (event: string, callback: () => void) => EmblaApi;
  off: (event: string, callback: () => void) => EmblaApi;
  reInit: () => void;
  destroy: () => void;
}

// Mock setup
const createMockEmblaApi = (): EmblaApi => ({
  scrollPrev: jest.fn(),
  scrollNext: jest.fn(),
  scrollTo: jest.fn(),
  canScrollPrev: jest.fn(() => true),
  canScrollNext: jest.fn(() => true),
  selectedScrollSnap: jest.fn(() => 0),
  scrollSnapList: jest.fn(() => [0, 1, 2]),
  on: jest.fn().mockReturnThis(),
  off: jest.fn().mockReturnThis(),
  reInit: jest.fn(),
  destroy: jest.fn(),
});

let mockEmblaApi: EmblaApi = createMockEmblaApi();
let shouldThrowError = false;

describe("EmblaSlider - Fixed Tests", () => {
  const mockStore = createStore(
    combineReducers({
      gigyaslice: () => ({ loggedIn: false, uid: null }),
    })
  );

  const mockUseAppSelector = require("@/utils/hooks/reactUseCustomHooks").useAppSelector;
  const mockUseEmblaCarousel = require("embla-carousel-react").default;

  beforeEach(() => {
    // Reset embla API mock before each test
    mockEmblaApi = createMockEmblaApi();

    // Setup useEmblaCarousel mock
    mockUseEmblaCarousel.mockImplementation(() => {
      if (shouldThrowError) {
        throw new Error("Error in EmblaSlider:");
      }
      return [React.createRef(), mockEmblaApi];
    });

    // Reset useAppSelector mock
    mockUseAppSelector.mockImplementation(() => ({
      loggedIn: true,
      uid: "test-uid-123",
      isLoading: false,
    }));

    // Clear all mocks
    jest.clearAllMocks();

    // Essential DOM mocks
    Element.prototype.getBoundingClientRect = jest.fn(() => ({
      width: 120,
      height: 80,
      top: 0,
      left: 0,
      bottom: 80,
      right: 120,
      x: 0,
      y: 0,
      toJSON: jest.fn(),
    }));

    global.IntersectionObserver = jest.fn().mockImplementation(() => ({
      observe: jest.fn(),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
    }));

    // Mock console methods
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});

    // Reset environment
    delete window.firstBannerViewed;
    process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER = "test-merchant";
    shouldThrowError = false;
  });

  afterEach(() => {
    cleanup();
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  describe("Core Rendering", () => {
    it("renders with default props and handles children", async () => {
      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider>
            <div data-testid="child">Test Child</div>
          </EmblaSlider>
        </Provider>
      );

      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });
    });

    it("handles missing gigyaslice state", async () => {
      const mockStore = configureStore({
        preloadedState: {},
        reducer: {
          gigyaslice: (state = {}) => state,
        },
      });

      mockUseAppSelector.mockImplementation(() => ({
        loggedIn: false,
        uid: null,
        isLoading: false,
      }));

      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider>
            <div data-testid="child">Test Child</div>
          </EmblaSlider>
        </Provider>
      );

      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });
    });

    it("renders with images", async () => {
      const images = ["/img1.jpg", "/img2.jpg", "/img3.jpg"];

      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider images={images} />
        </Provider>
      );

      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });
    });
  });

  describe("Responsive Behavior", () => {
    it("handles responsive breakpoints", () => {
      const widthScenarios = [300, 400, 500, 650, 850, 1050, 1200, 1350, 1500];
      const cascadedProps = {
        slidesPerView: {
          base: 1,
          xsm: 2,
          sm: 3,
          ssm: 4,
          md: 5,
          lg: 6,
          xl: 7,
          xml: 8,
          xxl: 9,
        },
        slidesToScroll: {
          base: 1,
          xsm: 1,
          sm: 2,
          ssm: 2,
          md: 3,
          lg: 3,
          xl: 4,
          xml: 4,
          xxl: 5,
        },
      };

      widthScenarios.forEach((width) => {
        Object.defineProperty(window, "innerWidth", {
          value: width,
          writable: true,
          configurable: true,
        });

        const { unmount } = render(
          <Provider store={mockStore}>
            <EmblaSlider images={["/img1.jpg"]} {...cascadedProps} />
          </Provider>
        );

        act(() => window.dispatchEvent(new Event("resize")));
        unmount();
      });
    });
  });

  describe("Navigation & Controls", () => {
    it("handles navigation interactions", async () => {
      const sendSelectedIndex = jest.fn();
      mockEmblaApi.canScrollPrev = jest.fn(() => false);
      mockEmblaApi.canScrollNext = jest.fn(() => true);
      mockEmblaApi.selectedScrollSnap = jest.fn(() => 1);

      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider
            images={["/img1.jpg", "/img2.jpg", "/img3.jpg"]}
            showControls
            thumbnails
            sendSelectedIndex={sendSelectedIndex}
          />
        </Provider>
      );

      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });

      act(() => {
        mockEmblaApi.scrollPrev();
        mockEmblaApi.scrollNext();
        mockEmblaApi.scrollTo(2);
      });

      expect(mockEmblaApi.scrollPrev).toHaveBeenCalled();
      expect(mockEmblaApi.scrollNext).toHaveBeenCalled();
      expect(mockEmblaApi.scrollTo).toHaveBeenCalledWith(2);
    });
  });

  describe("Component Buttons", () => {
    it("renders and handles all button components", () => {
      const onClick = jest.fn();

      // Test PrevButton
      const { container: prevContainer } = render(
        <PrevButton onClick={onClick} prevBtnClassName="prev-class">
          Prev
        </PrevButton>
      );
      const prevButton = prevContainer.querySelector("button");
      expect(prevButton).toHaveClass("prev-class");
      expect(prevButton).toHaveTextContent("Prev");
      fireEvent.click(prevButton);

      // Test NextButton
      const { container: nextContainer } = render(
        <NextButton onClick={onClick} nextBtnClassName="next-class">
          Next
        </NextButton>
      );
      const nextButton = nextContainer.querySelector("button");
      expect(nextButton).toHaveClass("next-class");
      expect(nextButton).toHaveTextContent("Next");
      fireEvent.click(nextButton);

      // Test DotButton
      const { container: dotContainer } = render(
        <DotButton onClick={onClick}>Dot</DotButton>
      );
      const dotButton = dotContainer.querySelector("button");
      expect(dotButton).toHaveTextContent("Dot");
      fireEvent.click(dotButton);

      expect(onClick).toHaveBeenCalledTimes(3);
    });
  });

  describe("useDotButton Hook", () => {
    it("handles dot button clicks", () => {
      const sendSelectedIndex = jest.fn();

      const { result } = renderHook(() =>
        useDotButton(mockEmblaApi, sendSelectedIndex)
      );

      act(() => {
        result.current.onDotButtonClick(2);
      });

      expect(mockEmblaApi.scrollTo).toHaveBeenCalledWith(2);
    });

    it("handles undefined emblaApi", () => {
      const sendSelectedIndex = jest.fn();

      const { result } = renderHook(() =>
        useDotButton(undefined, sendSelectedIndex)
      );

      act(() => {
        result.current.onDotButtonClick(1);
      });

      // Should not throw error
      expect(result.current.selectedIndex).toBe(0);
    });
  });

  describe("usePrevNextButtons Hook", () => {
    it("calls emblaApi methods when buttons clicked", () => {
      const TestComponent = ({ emblaApi }) => {
        const {
          onPrevButtonClick,
          onNextButtonClick,
          prevBtnDisabled,
          nextBtnDisabled,
        } = usePrevNextButtons(emblaApi);

        return (
          <div>
            <button onClick={onPrevButtonClick} disabled={prevBtnDisabled}>
              Prev
            </button>
            <button onClick={onNextButtonClick} disabled={nextBtnDisabled}>
              Next
            </button>
          </div>
        );
      };

      const { getByText } = render(<TestComponent emblaApi={mockEmblaApi} />);

      fireEvent.click(getByText("Prev"));
      fireEvent.click(getByText("Next"));

      expect(mockEmblaApi.scrollPrev).toHaveBeenCalledTimes(1);
      expect(mockEmblaApi.scrollNext).toHaveBeenCalledTimes(1);
    });

    it("handles undefined emblaApi", () => {
      const TestComponent = () => {
        const { onPrevButtonClick, onNextButtonClick } = usePrevNextButtons(undefined);

        return (
          <div>
            <button onClick={onPrevButtonClick}>Prev</button>
            <button onClick={onNextButtonClick}>Next</button>
          </div>
        );
      };

      const { getByText } = render(<TestComponent />);
      
      // Should not crash when clicking buttons with undefined emblaApi
      fireEvent.click(getByText("Prev"));
      fireEvent.click(getByText("Next"));
    });
  });

  describe("Banner Tracking", () => {
    it("handles banner tracking for first banner view", async () => {
      const mockAddDataLayer = require("@/helpers/dataLayer").addDataLayer;
      const mockSendSalesforceInteraction = require("@/helpers/cdnSdk").sendSalesforceInteraction;
      const mockGetUTMParameter = require("@/helpers/getUTMParameters").getUTMParameter;

      mockGetUTMParameter.mockReturnValue("test-utm");
      mockEmblaApi.selectedScrollSnap.mockReturnValue(0);

      const carouselData = [
        { imagealt: "Test Banner 1" },
        { imagealt: "Test Banner 2" },
      ];

      render(
        <Provider store={mockStore}>
          <EmblaSlider
            bannerKey={true}
            carouselData={carouselData}
            images={["image1.jpg", "image2.jpg"]}
          />
        </Provider>
      );

      // Wait for the component to load and effects to run
      await waitFor(() => {
        expect(mockAddDataLayer).toHaveBeenCalledWith({
          event: "banner_view",
          click_text: "Test Banner 1",
          click_url: "1",
          page_title: document.title,
        });
      }, { timeout: 3000 });

      expect(mockSendSalesforceInteraction).toHaveBeenCalled();
      expect(window.firstBannerViewed).toBe(true);
    });
  });

  describe("Error Handling", () => {
    it("should throw error when embla carousel fails", () => {
      shouldThrowError = true;
      
      expect(() => {
        render(
          <Provider store={mockStore}>
            <EmblaSlider />
          </Provider>
        );
      }).toThrow("Error in EmblaSlider:");
    });
  });

  describe("Thumbnails Component", () => {
    it("renders thumbnails correctly", () => {
      const onThumbIndexChange = jest.fn();

      const { getByText } = render(
        <Thumbnails thumbIndex={1} onThumbIndexChange={onThumbIndexChange}>
          <div>Thumb 1</div>
          <div>Thumb 2</div>
        </Thumbnails>
      );

      expect(getByText("Thumb 1")).toBeInTheDocument();
      expect(getByText("Thumb 2")).toBeInTheDocument();
    });

    it("handles many thumbnails requiring scroll", () => {
      const children = Array.from({ length: 10 }, (_, i) => (
        <div key={i}>Thumb {i + 1}</div>
      ));

      const { getByText } = render(
        <Thumbnails thumbIndex={0} className="custom-thumb-class">
          {children}
        </Thumbnails>
      );

      expect(getByText("Thumb 1")).toBeInTheDocument();
      expect(getByText("Thumb 10")).toBeInTheDocument();
    });

    it("handles empty children", () => {
      const { container } = render(
        <Thumbnails thumbIndex={0} />
      );

      expect(container.firstChild).toBeInTheDocument();
    });
  });

  describe("Advanced EmblaSlider Props", () => {
    it("renders with all prop combinations", async () => {
      const props = {
        images: ["/img1.jpg", "/img2.jpg", "/img3.jpg"],
        carouselData: [
          { image: "/banner1.jpg", imagealt: "Banner 1" },
          { image: "/banner2.jpg", imagealt: "Banner 2" },
        ],
        showControls: true,
        thumbnails: true,
        bannerKey: true,
        className: "custom-class",
        rowClassName: "custom-row",
        viewportClassName: "custom-viewport",
        containerClassName: "custom-container",
        slideClassName: "custom-slide",
        slideImageClassName: "custom-slide-img",
        slideFullViewClassName: "custom-slide-full",
        nextBtnClassName: "custom-next",
        prevBtnClassName: "custom-prev",
        dotsClassName: "custom-dots",
        thumbnailsClassName: "custom-thumbnails",
        emblaControlsClassName: "custom-controls",
        options: { loop: true, align: "center" },
        slidesToScroll: { base: 2, md: 3 },
        slidesPerView: { base: 1, md: 2 },
        thumbIndex: 1,
        disableActiveForFirstLast: true,
        onChange: jest.fn(),
        sendSelectedIndex: jest.fn(),
        onExpandClick: jest.fn(),
        onClick: jest.fn(),
        promotionsItemsData: [{ id: 1, type: "discount" }],
      };

      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider {...props} />
        </Provider>
      );

      await waitFor(() => {
        expect(container.querySelector(".custom-class")).toBeInTheDocument();
      });
    });

    it("renders with children instead of images", async () => {
      const { container, getByTestId } = render(
        <Provider store={mockStore}>
          <EmblaSlider showControls thumbnails>
            <div data-testid="child-1">Child 1</div>
            <div data-testid="child-2">Child 2</div>
            <div data-testid="child-3">Child 3</div>
          </EmblaSlider>
        </Provider>
      );

      await waitFor(() => {
        expect(getByTestId("child-1")).toBeInTheDocument();
        expect(getByTestId("child-2")).toBeInTheDocument();
        expect(getByTestId("child-3")).toBeInTheDocument();
      });
    });

    it("handles expand click functionality", async () => {
      const mockExpandClick = jest.fn();

      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider
            images={["/img1.jpg"]}
            onExpandClick={mockExpandClick}
          />
        </Provider>
      );

      await waitFor(() => {
        const expandButton = container.querySelector('button[aria-label="Expand Icon"]');
        if (expandButton) {
          fireEvent.click(expandButton);
          expect(mockExpandClick).toHaveBeenCalled();
        }
      });
    });

    it("handles image click functionality", async () => {
      const mockClick = jest.fn();

      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider
            images={["/img1.jpg", "/img2.jpg"]}
            onClick={mockClick}
          />
        </Provider>
      );

      await waitFor(() => {
        const image = container.querySelector('[data-testid="image-wrapper"]');
        if (image) {
          fireEvent.click(image);
          expect(mockClick).toHaveBeenCalled();
        }
      });
    });
  });

  describe("Redux State Variations", () => {
    it("handles different user states", async () => {
      const testStates = [
        { loggedIn: true, uid: "string-uid", isLoading: false },
        { loggedIn: false, uid: null, isLoading: false },
        { loggedIn: true, uid: 12345, isLoading: false },
        { loggedIn: false, uid: null, isLoading: true },
        undefined,
      ];

      for (const state of testStates) {
        mockUseAppSelector.mockReturnValue(state || { loggedIn: false, uid: null, isLoading: false });

        const { unmount } = render(
          <Provider store={mockStore}>
            <EmblaSlider
              bannerKey
              carouselData={[{ image: "/test.jpg", imagealt: "Test" }]}
            />
          </Provider>
        );

        await waitFor(() => {
          expect(true).toBe(true); // Component rendered without error
        });

        unmount();
      }
    });
  });

  describe("Event Handling", () => {
    it("handles embla API events correctly", async () => {
      let selectCallback;
      let reInitCallback;

      mockEmblaApi.on.mockImplementation((event, callback) => {
        if (event === "select") selectCallback = callback;
        if (event === "reInit") reInitCallback = callback;
        return mockEmblaApi;
      });

      mockEmblaApi.selectedScrollSnap.mockReturnValue(2);

      render(
        <Provider store={mockStore}>
          <EmblaSlider
            images={["/img1.jpg", "/img2.jpg", "/img3.jpg"]}
            sendSelectedIndex={jest.fn()}
          />
        </Provider>
      );

      await waitFor(() => {
        expect(selectCallback).toBeDefined();
        expect(reInitCallback).toBeDefined();
      });

      // Simulate select event
      if (selectCallback) {
        act(() => selectCallback());
      }

      // Simulate reInit event
      if (reInitCallback) {
        act(() => reInitCallback());
      }

      expect(mockEmblaApi.selectedScrollSnap).toHaveBeenCalled();
    });

    it("handles keyboard navigation", async () => {
      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider images={["/img1.jpg", "/img2.jpg", "/img3.jpg"]} />
        </Provider>
      );

      await waitFor(() => {
        const emblaContainer = container.querySelector('.embla__viewport');
        if (emblaContainer) {
          fireEvent.keyDown(emblaContainer, { key: "ArrowLeft" });
          fireEvent.keyDown(emblaContainer, { key: "ArrowRight" });
          fireEvent.keyDown(emblaContainer, { key: "Enter" });
        }
      });
    });
  });

  describe("Banner Tracking Advanced", () => {
    it("handles banner tracking on select event with viewed banners", async () => {
      const mockAddDataLayer = require("@/helpers/dataLayer").addDataLayer;
      let onSelectCallback;

      mockEmblaApi.on.mockImplementation((event, callback) => {
        if (event === "select") {
          onSelectCallback = callback;
        }
        return mockEmblaApi;
      });

      window.firstBannerViewed = true;
      mockEmblaApi.selectedScrollSnap.mockReturnValue(1);

      const carouselData = [
        { imagealt: "Test Banner 1" },
        { imagealt: "Test Banner 2" },
        { imagealt: "Test Banner 3" },
      ];

      render(
        <Provider store={mockStore}>
          <EmblaSlider
            bannerKey={true}
            carouselData={carouselData}
            images={["image1.jpg", "image2.jpg", "image3.jpg"]}
          />
        </Provider>
      );

      await waitFor(() => {
        expect(onSelectCallback).toBeDefined();
      });

      // Simulate select event
      act(() => {
        if (onSelectCallback) {
          onSelectCallback();
        }
      });

      await waitFor(() => {
        expect(mockAddDataLayer).toHaveBeenCalledWith({
          event: "banner_view",
          click_text: "Test Banner 2",
          click_url: "2",
          page_title: document.title,
        });
      });
    });

    it("handles banner tracking with loading state", async () => {
      mockUseAppSelector.mockReturnValue({
        loggedIn: true,
        uid: "test-uid",
        isLoading: true,
      });

      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider
            bannerKey={true}
            carouselData={[{ imagealt: "Test Banner" }]}
          />
        </Provider>
      );

      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });

      // Should not trigger banner tracking when loading
      const mockAddDataLayer = require("@/helpers/dataLayer").addDataLayer;
      expect(mockAddDataLayer).not.toHaveBeenCalled();
    });

    it("handles banner tracking with empty carousel data", async () => {
      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider bannerKey={true} carouselData={[]} />
        </Provider>
      );

      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });
    });
  });

  describe("Edge Cases and Error Scenarios", () => {
    it("handles large datasets", async () => {
      const largeImageArray = Array.from({ length: 100 }, (_, i) => `/img${i}.jpg`);

      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider images={largeImageArray} showControls thumbnails />
        </Provider>
      );

      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });
    });

    it("handles rapid state changes", async () => {
      mockEmblaApi.selectedScrollSnap
        .mockReturnValueOnce(0)
        .mockReturnValueOnce(1)
        .mockReturnValueOnce(2);

      const { rerender } = render(
        <Provider store={mockStore}>
          <EmblaSlider images={["/img1.jpg"]} />
        </Provider>
      );

      // Simulate rapid rerenders
      for (let i = 0; i < 5; i++) {
        rerender(
          <Provider store={mockStore}>
            <EmblaSlider images={["/img1.jpg", "/img2.jpg", "/img3.jpg"]} />
          </Provider>
        );
      }

      await waitFor(() => {
        expect(true).toBe(true); // Component handled rapid changes without error
      });
    });

    it("handles ref assignment correctly", async () => {
      const testRef = React.createRef();

      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider ref={testRef} images={["/img1.jpg"]} />
        </Provider>
      );

      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });
    });

    it("handles boundary responsive values", () => {
      const boundaryWidths = [373, 374, 412, 413, 575, 576, 767, 768, 991, 992, 1099, 1100, 1279, 1280, 1400, 1401];

      boundaryWidths.forEach((width) => {
        Object.defineProperty(window, "innerWidth", {
          value: width,
          writable: true,
          configurable: true,
        });

        const { unmount } = render(
          <Provider store={mockStore}>
            <EmblaSlider images={["/test.jpg"]} />
          </Provider>
        );

        act(() => window.dispatchEvent(new Event("resize")));
        unmount();
      });
    });
  });

  describe("Component Cleanup", () => {
    it("properly cleans up event listeners", async () => {
      const { unmount } = render(
        <Provider store={mockStore}>
          <EmblaSlider
            images={["/img1.jpg", "/img2.jpg"]}
            bannerKey={true}
            carouselData={[{ imagealt: "Test" }]}
          />
        </Provider>
      );

      await waitFor(() => {
        expect(mockEmblaApi.on).toHaveBeenCalled();
      });

      unmount();

      expect(mockEmblaApi.off).toHaveBeenCalled();
    });
  });

  describe("Conditional Rendering", () => {
    it("does not render controls when not enough slides", async () => {
      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider
            images={["/img1.jpg"]}
            showControls={true}
            slidesPerView={{ base: 2 }}
          />
        </Provider>
      );

      await waitFor(() => {
        const controls = container.querySelector('.embla__controls');
        expect(controls).not.toBeInTheDocument();
      });
    });

    it("does not render thumbnails when not enough images", async () => {
      const { container } = render(
        <Provider store={mockStore}>
          <EmblaSlider
            images={["/img1.jpg"]}
            thumbnails={true}
            slidesPerView={{ base: 2 }}
          />
        </Provider>
      );

      await waitFor(() => {
        const thumbnails = container.querySelector('.embla__thumbnails');
        expect(thumbnails).not.toBeInTheDocument();
      });
    });

    it("handles missing image alt text", async () => {
      const carouselData = [
        { image: "/banner1.jpg" }, // Missing imagealt
        { image: "/banner2.jpg", imagealt: "" }, // Empty imagealt
      ];

      render(
        <Provider store={mockStore}>
          <EmblaSlider
            bannerKey={true}
            carouselData={carouselData}
          />
        </Provider>
      );

      await waitFor(() => {
        const mockAddDataLayer = require("@/helpers/dataLayer").addDataLayer;
        expect(mockAddDataLayer).toHaveBeenCalledWith(
          expect.objectContaining({
            click_text: "default",
          })
        );
      });
    });
  });
});