/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import ReceipeInspiration from "@/templates/common/ReceipeInspiration";
import getMessage from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="site-container" className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@/components/EmblaSlider", () => (props: any) => (
  <div data-testid="embla-slider" className={props.className}>
    {props.children}
  </div>
));

jest.mock("@/templates/recipes/UI/Cards/RecipeCarouselCard", () => (props: any) => (
  <div data-testid="recipe-card">{props.item.id}</div>
));

jest.mock("@/templates/common/ToastMessage", () => () => (
  <div data-testid="toast-message">Toast</div>
));

jest.mock("@/templates/recipes/common/commonRecipeFunctions/getRecipes", () => jest.fn());

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/summer/summer-inspiration"),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn((fn) => fn({ RecipeToList: { favourite: { recipes: ["r1", "r2"] } } })),
  useAppDispatch: () => jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({}));

jest.mock("@/templates/recipes/common/commonRecipeFunctions/getAemMessage", () =>
  jest.fn()
);

jest.mock("@/utils/redux/recipes/recipeSlice", () => ({
  setMessages: jest.fn((data) => ({ type: "setMessages", payload: data })),
}));

jest.mock("@/utils/redux/recipes/aemContentSlice", () => ({
  setAemData: jest.fn((data) => ({ type: "setAemData", payload: data })),
  setAemMealPlanData: jest.fn((data) => ({ type: "setAemMealPlanData", payload: data })),
  setAemMealPlanPopupData: jest.fn((data) => ({ type: "setAemMealPlanPopupData", payload: data })),
}));

jest.mock("@/utils/redux/mealPlan/mealPlanSlice", () => ({
  setMessages: jest.fn((data) => ({ type: "setMealPlanMessages", payload: data })),
}));

describe("ReceipeInspiration", () => {
  const mockRecipes = [
    { id: "r1", image: "/img1.jpg", title: "Recipe 1" },
    { id: "r2", image: "/img2.jpg", title: "Recipe 2" },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    (getMessage as jest.Mock).mockResolvedValue({
      successAndErrorMessages: { key: "msg" },
      aemData: { key: "data" },
      aemMealPlanData: { key: "meal" },
      aemMealPlanPopupData: { key: "popup" },
    });
  });

  it("should render ToastMessage and SiteContainer", () => {
    render(<ReceipeInspiration props={{ recipeDetailsList: mockRecipes }} />);
    expect(screen.getByTestId("toast-message")).toBeInTheDocument();
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
  });

  it("should render RecipeCards inside EmblaSlider", () => {
    render(<ReceipeInspiration props={{ recipeDetailsList: mockRecipes }} />);
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
    const recipeCards = screen.getAllByTestId("recipe-card");
    expect(recipeCards).toHaveLength(2);
    expect(recipeCards[0]).toHaveTextContent("r1");
  });

  it("should add special slider class when recipeLength <= 3", () => {
    render(<ReceipeInspiration props={{ recipeDetailsList: mockRecipes }} />);
    const slider = screen.getByTestId("embla-slider");
    expect(slider.className).toContain("justify-center");
  });

  it("should dispatch redux actions on mount", async () => {
    const { setMessages } = require("@/utils/redux/recipes/recipeSlice");
    const { setAemData, setAemMealPlanData, setAemMealPlanPopupData } =
      require("@/utils/redux/recipes/aemContentSlice");
    const { setMessages: setMealPlanMessages } =
      require("@/utils/redux/mealPlan/mealPlanSlice");

    render(<ReceipeInspiration props={{ recipeDetailsList: mockRecipes }} />);

    await waitFor(() => {
      expect(setMessages).toHaveBeenCalled();
      expect(setAemData).toHaveBeenCalled();
      expect(setMealPlanMessages).toHaveBeenCalled();
      expect(setAemMealPlanData).toHaveBeenCalled();
      expect(setAemMealPlanPopupData).toHaveBeenCalled();
    });
  });

  it("should apply bg-grey150 class when pathname matches", () => {
    const { container } = render(<ReceipeInspiration props={{ recipeDetailsList: mockRecipes }} />);
    const outerBox = container.querySelector("div.pb-2.lgs\\:pb-12");
    expect(outerBox).toHaveClass("bg-grey150");
  });
});
