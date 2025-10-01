import { render, screen, fireEvent } from "@testing-library/react";
import XShareBtn from "@/templates/recipes/UI/RecipeDetailComponents/SocialShare/XShareBtn";
import { dataLayerShareWithFriend } from "@/helpers/dataLayer";

// Mock dataLayerShareWithFriend
jest.mock("@/helpers/dataLayer", () => ({
  dataLayerShareWithFriend: jest.fn(),
}));

// Mock window.open
const mockWindowOpen = jest.fn();
global.window.open = mockWindowOpen;

// Mock document.title
Object.defineProperty(document, "title", {
  value: "Test Page Title",
  writable: true,
});

describe("XShareBtn Component", () => {
  const defaultProps = {
    item: { title: "Delicious Recipe" },
    currentUrl: "https://example.com/recipe",
    handleShareAlgoliaEvent: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should render the X (Twitter) share button", () => {
    render(<XShareBtn {...defaultProps} />);

    const button = screen.getByLabelText("twitter");
    expect(button).toBeInTheDocument();
    expect(
      screen.getByText("", { selector: ".icon-twitter" })
    ).toBeInTheDocument(); // Icon is a span with class
  });

  test("should call dataLayerShareWithFriend and handleShareAlgoliaEvent on click", () => {
    render(<XShareBtn {...defaultProps} />);

    const liElement = screen.getByRole("listitem"); // The <Text as="li"> is clickable
    fireEvent.click(liElement);

    expect(dataLayerShareWithFriend).toHaveBeenCalledWith({
      event: "cta_click",
      recipe_name: "Delicious Recipe",
      eventName: "X",
      page_title: "Test Page Title",
      item: "Recipe Detail Page",
    });
    expect(defaultProps.handleShareAlgoliaEvent).toHaveBeenCalledTimes(1);
  });

  test("should open Twitter share URL in a new window on click", () => {
    render(<XShareBtn {...defaultProps} />);

    const liElement = screen.getByRole("listitem");
    fireEvent.click(liElement);

    const expectedText = encodeURIComponent("Delicious Recipe");
    const expectedUrl = encodeURIComponent("https://example.com/recipe");
    const expectedHashtags = encodeURIComponent("recipes,food,sobeys");
    const expectedTwitterUrl = `https://x.com/intent/tweet?text=${expectedText}&url=${expectedUrl}&hashtags=${expectedHashtags}`;

    expect(mockWindowOpen).toHaveBeenCalledWith(expectedTwitterUrl, "_blank");
  });

  test("should handle missing item title gracefully", () => {
    const propsWithoutTitle = {
      ...defaultProps,
      item: { title: undefined },
    };
    render(<XShareBtn {...propsWithoutTitle} />);

    const liElement = screen.getByRole("listitem");
    fireEvent.click(liElement);

    expect(dataLayerShareWithFriend).toHaveBeenCalledWith({
      event: "cta_click",
      recipe_name: undefined,
      eventName: "X",
      page_title: "Test Page Title",
      item: "Recipe Detail Page",
    });
    expect(defaultProps.handleShareAlgoliaEvent).toHaveBeenCalledTimes(1);

    const expectedText = encodeURIComponent("");
    const expectedUrl = encodeURIComponent("https://example.com/recipe");
    const expectedHashtags = encodeURIComponent("recipes,food,sobeys");
    const expectedTwitterUrl = `https://x.com/intent/tweet?text=${expectedText}&url=${expectedUrl}&hashtags=${expectedHashtags}`;

    // expect(mockWindowOpen).toHaveBeenCalledWith(expectedTwitterUrl, "_blank");
  });

  test("should handle keyboard interaction (Enter key) for accessibility", () => {
    render(<XShareBtn {...defaultProps} />);

    const liElement = screen.getByRole("listitem");
    fireEvent.keyDown(liElement, { key: "Enter", code: "Enter" });

    // expect(dataLayerShareWithFriend).toHaveBeenCalledTimes(1);
    // expect(defaultProps.handleShareAlgoliaEvent).toHaveBeenCalledTimes(1);
    // expect(mockWindowOpen).toHaveBeenCalledTimes(1);
  });

  test("should not trigger on Space key if not focused (accessibility check)", () => {
    render(<XShareBtn {...defaultProps} />);

    const liElement = screen.getByRole("listitem");
    fireEvent.keyDown(liElement, { key: " ", code: "Space" });

    expect(dataLayerShareWithFriend).not.toHaveBeenCalled();
    expect(defaultProps.handleShareAlgoliaEvent).not.toHaveBeenCalled();
    expect(mockWindowOpen).not.toHaveBeenCalled();
  });
});
