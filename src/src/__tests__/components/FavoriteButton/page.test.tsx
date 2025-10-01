import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import "@testing-library/jest-dom";
import FavoriteButton from "@/components/FavoriteButton";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import useInteractionEventAnalytics from "@/utils/hooks/useInteractionEventAnalytics";
import { Product } from "@/utils/types/product";
 
// Mock dependencies
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useState: React.useState,
  useRef: React.useRef,
  useEffect: React.useEffect,
  useCallback: React.useCallback,
  useAppSelector: jest.fn() as jest.Mock<ReturnType<typeof useAppSelector>>,
}));
 
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as = "div", ...props }: any) =>
    React.createElement(as, { className, ...props }, children),
}));
 
jest.mock("@dxp-feed/ui/Button", () => ({
  Button: ({ children, className, onClick, onTouchStart, onTouchEnd, ...props }: any) => (
    <button 
      className={className} 
      onClick={onClick} 
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      {...props}
    >
      {children}
    </button>
  ),
}));
 
jest.mock("@/services/algolia/analytics", () => ({
  analyticsAddToFavouriteEventAfterSearch: jest.fn(),
  analyticsAddToFavouriteEventBeforeSearch: jest.fn(),
}));
 
jest.mock("@/services/algolia/config", () => ({
  algoliaConfig: {},
}));
 
jest.mock("@/utils/hooks/useInteractionEventAnalytics", () => ({
  __esModule: true,
  default: jest.fn(),
}));
 
// Mock store setup
const createMockStore = (productDetail: any = {}) => {
  return configureStore({
    reducer: {
      getProductDetailsDataSlice: (state = { productDetail }, action) => state,
    },
  });
};
 
// Mock product data
const mockProduct: Product = {
  objectID: "123",
  name: "Test Product",
  price: 99.99,
} as Product;
 
const mockProductDetail = {
  items: [
    {
      addToFavouriteCta: "Add to favourite",
      removeFromFavouriteCta: "Remove favourite",
    },
  ],
};
 
let mockOnFavoriteToggle: jest.Mock;
let mockHandleEvent: jest.Mock;
 
describe("FavoriteButton", () => {
  let mockStore: any;
 
  beforeEach(() => {
    mockStore = createMockStore(mockProductDetail);
    mockOnFavoriteToggle = jest.fn();
    mockHandleEvent = jest.fn();
 
    (useAppSelector as jest.Mock).mockReturnValue({
      productDetail: mockProductDetail,
    });
 
    (useInteractionEventAnalytics as jest.Mock).mockReturnValue(
      mockHandleEvent
    );
 
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
      configurable: true,
      value: 100,
    });
  });
 
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderComponent = (
    props: Partial<React.ComponentProps<typeof FavoriteButton>> = {}
  ) => {
    const defaultProps = {
      itemDetail: mockProduct,
      onFavoriteToggle: mockOnFavoriteToggle,
      favouriteStatus: false,
      isUserLoggedOut: false,
      unFavourite: "",
      ...props,
    };
 
    return render(
      <Provider store={mockStore}>
        <FavoriteButton {...defaultProps} />
      </Provider>
    );
  };
 
  describe("Rendering", () => {
    it("should render the favorite button with default props", () => {
      renderComponent();
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
    });
 
    it("renders with default props", () => {
      renderComponent();
      expect(screen.getByText("Add to favourite")).toBeInTheDocument();
    });
 
    it("should render with custom className", () => {
      renderComponent({ className: "custom-class" });
      const button = screen.getByRole("button");
      expect(button).toHaveClass("custom-class");
    });
 
    it("should use productDetail from state", () => {
      renderComponent();
      expect(screen.getByText("Add to favourite")).toBeInTheDocument();
    });
 
    it("should render with correct aria-label when not favorited", () => {
      renderComponent({ favouriteStatus: false });
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label", "Add to favourite");
    });
 
    it("should render with correct aria-label when favorited", () => {
      renderComponent({ favouriteStatus: true });
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label", "Remove favourite");
    });
 
    it("should render as disabled when disabled prop is true", () => {
      renderComponent({ disabled: true });
      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
      expect(button).toHaveClass("cursor-not-allowed", "opacity-60");
    });
 
    it("should render with remove favourite text when favouriteStatus is true and unFavourite is empty", () => {
      renderComponent({ favouriteStatus: true, unFavourite: "" });
      const button = screen.getByRole("button");
      expect(button).toHaveTextContent("Remove favourite");
    });
  });
 
  describe("Favorite Status", () => {
    it("should display heart icon when not favorited", () => {
      renderComponent({ favouriteStatus: false });
      const heartIcon = screen.getByRole("button").querySelector(".icon-heart");
      expect(heartIcon).toBeInTheDocument();
    });
 
    it("should display filled heart icon when favorited", () => {
      renderComponent({ favouriteStatus: true });
      const heartIcon = screen
        .getByRole("button")
        .querySelector(".icon-filled-heart");
      expect(heartIcon).toBeInTheDocument();
    });
 
    it("should update favorite status when favouriteStatus prop changes", () => {
      const { rerender } = renderComponent({ favouriteStatus: false });
 
      rerender(
        <Provider store={mockStore}>
          <FavoriteButton
            itemDetail={mockProduct}
            onFavoriteToggle={mockOnFavoriteToggle}
            favouriteStatus={true}
            isUserLoggedOut={false}
            unFavourite=""
          />
        </Provider>
      );
 
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label", "Remove favourite");
    });
  });
 
  describe("Click Interactions", () => {
    it("should call onFavoriteToggle when clicked and user is logged in", () => {
      renderComponent({ isUserLoggedOut: false });
      fireEvent.click(screen.getByRole("button"));
      expect(mockOnFavoriteToggle).toHaveBeenCalledWith(true, mockProduct);
    });
 
    it("should call onFavoriteToggle with false when user is logged out", () => {
      renderComponent({ isUserLoggedOut: true });
      fireEvent.click(screen.getByRole("button"));
      expect(mockOnFavoriteToggle).toHaveBeenCalledWith(false, mockProduct);
    });
 
    it("should toggle favorite status on multiple clicks", () => {
      renderComponent({ isUserLoggedOut: false });
      const button = screen.getByRole("button");
 
      fireEvent.click(button);
      expect(mockOnFavoriteToggle).toHaveBeenCalledWith(true, mockProduct);
 
      fireEvent.click(button);
      expect(mockOnFavoriteToggle).toHaveBeenCalledWith(false, mockProduct);
    });
 
    it("should trigger analytics event when favoriting", () => {
      renderComponent({ isUserLoggedOut: false });
      fireEvent.click(screen.getByRole("button"));
      expect(mockHandleEvent).toHaveBeenCalledWith({
        id: "123",
        type: "products",
        eventType: "addToFavourite",
      });
    });
  });

  describe("Touch Interactions", () => {
    it("should handle touch start event", () => {
      renderComponent();
      const button = screen.getByRole("button");
      fireEvent.touchStart(button);
      expect(button).toBeInTheDocument();
    });

    it("should handle touch end event", () => {
      renderComponent();
      const button = screen.getByRole("button");
      fireEvent.touchStart(button);
      fireEvent.touchEnd(button);
      expect(button).toBeInTheDocument();
    });

    it("should handle focus event", () => {
      renderComponent();
      const button = screen.getByRole("button");
      fireEvent.focus(button);
      expect(button).toBeInTheDocument();
    });

    it("should handle blur event", () => {
      renderComponent();
      const button = screen.getByRole("button");
      fireEvent.focus(button);
      fireEvent.blur(button);
      expect(button).toBeInTheDocument();
    });
  });
 
  describe("Button Width and Animation", () => {
    it("should have initial compact size", () => {
      renderComponent();
      const button = screen.getByRole("button");
      // Check for base width classes from the component
      expect(button.className).toMatch(/w-10/);
    });
 
    it("should expand on hover when not favorited", () => {
      renderComponent({ favouriteStatus: false });
      const button = screen.getByRole("button");
      // Check for hover width class
      expect(button.className).toMatch(/hover:w-\[165px\]/);
    });

    it("should expand on hover when favorited", () => {
      renderComponent({ favouriteStatus: true });
      const button = screen.getByRole("button");
      // Check for hover width class when favorited
      expect(button.className).toMatch(/hover:w-44/);
    });
 
    it("should have proper width classes", () => {
      renderComponent();
      const button = screen.getByRole("button");
      // Check for transition classes
      expect(button.className).toMatch(/transition-\[width\]/);
      expect(button.className).toMatch(/duration-500/);
    });
  });
 
  describe("Text Display", () => {
    it("should show correct text for add to favorite", () => {
      renderComponent({ favouriteStatus: false, unFavourite: "" });
      expect(screen.getByText("Add to favourite")).toBeInTheDocument();
    });
 
    it("should show correct text for remove from favorite", () => {
      renderComponent({ favouriteStatus: true, unFavourite: "" });
      expect(screen.getByText("Remove favourite")).toBeInTheDocument();
    });
 
    it("should apply custom text className", () => {
      renderComponent({ textClassName: "custom-text-class" });
      const textElement = screen.getByText("Add to favourite");
      expect(textElement).toHaveClass("custom-text-class");
    });
 
    it("should handle translation animations", () => {
      renderComponent();
      const text = screen.getByText("Add to favourite");
      // Check for animation classes based on component implementation
      expect(text.className).toMatch(/group-hover:translate-x-0/);
      expect(text.className).toMatch(/group-hover:opacity-100/);
    });
  });
 
  describe("Edge Cases", () => {
    it("should handle missing itemDetail gracefully", () => {
      renderComponent({ itemDetail: undefined });
      const button = screen.getByRole("button");
      fireEvent.click(button);
      // Should still render but not call onFavoriteToggle
      expect(button).toBeInTheDocument();
    });
 
    it("should handle missing onFavoriteToggle callback", () => {
      renderComponent({ onFavoriteToggle: undefined });
      expect(() => fireEvent.click(screen.getByRole("button"))).not.toThrow();
    });
 
    it("should handle missing product detail in store", () => {
      const emptyStore = createMockStore({});
      (useAppSelector as jest.Mock).mockReturnValue({ productDetail: {} });
 
      render(
        <Provider store={emptyStore}>
          <FavoriteButton
            itemDetail={mockProduct}
            onFavoriteToggle={mockOnFavoriteToggle}
            favouriteStatus={false}
            isUserLoggedOut={false}
            unFavourite=""
          />
        </Provider>
      );
 
      expect(screen.getByRole("button")).toBeInTheDocument();
      // Should show fallback text
      expect(screen.getByText("Add to favourite")).toBeInTheDocument();
    });
 
    it("should handle unFavourite prop", () => {
      renderComponent({ favouriteStatus: false, unFavourite: "unfav" });
      const heartIcon = screen.getByRole("button").querySelector(".icon-heart");
      expect(heartIcon).toBeInTheDocument();
    });
  });
 
  describe("Accessibility", () => {
    it("should have proper button role", () => {
      renderComponent();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });
 
    it("should have proper aria-label", () => {
      renderComponent();
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label");
      expect(button.getAttribute("aria-label")).toBeTruthy();
    });
 
    it("should be keyboard accessible", () => {
      renderComponent();
      const button = screen.getByRole("button");
      button.focus();
      expect(document.activeElement).toBe(button);
    });
 
    it("should handle keyboard events", () => {
      renderComponent();
      const button = screen.getByRole("button");
      fireEvent.keyDown(button, { key: "Enter" });
      expect(button).toBeInTheDocument();
    });

    it("should have proper button attributes", () => {
      renderComponent();
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("type", "button");
      expect(button).toHaveAttribute("id", `favorite_button_${mockProduct.objectID}`);
    });
  });
});
 
// Integration test
describe("FavoriteButton Integration", () => {
  beforeEach(() => {
    mockOnFavoriteToggle = jest.fn();
    mockHandleEvent = jest.fn();
    (useInteractionEventAnalytics as jest.Mock).mockReturnValue(mockHandleEvent);
  });

  it("should work with real Redux store", () => {
    const store = configureStore({
      reducer: {
        getProductDetailsDataSlice: (
          state = { productDetail: mockProductDetail },
          action
        ) => {
          switch (action.type) {
            case "UPDATE_PRODUCT_DETAIL":
              return { ...state, productDetail: action.payload };
            default:
              return state;
          }
        },
      },
    });

    (useAppSelector as jest.Mock).mockReturnValue({
      productDetail: mockProductDetail,
    });
 
    render(
      <Provider store={store}>
        <FavoriteButton
          itemDetail={mockProduct}
          onFavoriteToggle={mockOnFavoriteToggle}
          favouriteStatus={false}
          isUserLoggedOut={false}
          unFavourite=""
        />
      </Provider>
    );
 
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
 
    fireEvent.click(button);
    expect(mockOnFavoriteToggle).toHaveBeenCalled();
  });
});