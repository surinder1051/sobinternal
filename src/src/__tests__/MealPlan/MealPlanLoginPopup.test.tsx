import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MealPlanLoginPopup from "@/templates/mealPlan/_components/MealPlanLoginPopup";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { useLogin } from "@/helpers/useCommonFunctions";
import useScrollBlocker from "@/templates/recipes/common/commonRecipeFunctions/useScrollBlocker";

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
  useEffect: jest.requireActual("react").useEffect,
}));

jest.mock("@/helpers/useCommonFunctions", () => ({
  useLogin: jest.fn(),
}));

jest.mock("@/templates/recipes/common/commonRecipeFunctions/useScrollBlocker", () => ({
  __esModule: true,
  default: jest.fn(),
}));

describe("MealPlanLoginPopup", () => {
  const closeModalMock = jest.fn();
  const loadLoginMock = jest.fn();
  const mockBodyRef = { current: { ownerDocument: { body: document.body } } };

  beforeEach(() => {
    jest.clearAllMocks();
    (useLogin as jest.Mock).mockReturnValue({ loadLogin: loadLoginMock });
    (useScrollBlocker as jest.Mock).mockReturnValue({ bodyRef: mockBodyRef });
    (useAppSelector as jest.Mock).mockReturnValue({
      saveYourMealPlanHeading: "Save Your Meal Plan",
      closeModalAriaLabel: "Close Modal",
      saveYourMealPlanDescription: { html: "<p>Description text</p>" },
      loginRegisterButton: "Login / Register",
    });
  });

  it("renders modal content correctly", () => {
    render(
      <MealPlanLoginPopup
        isModalOpen={true}
        label="test"
        closeModal={closeModalMock}
      />
    );

    expect(screen.getByText(/Save Your Meal Plan!/i)).toBeInTheDocument();
   expect(screen.getByRole("button", { name: /Close modal/i })).toBeInTheDocument();
    expect(screen.getByText("Login / Register")).toBeInTheDocument();
    // expect(screen.getByText("Description text")).toBeInTheDocument();
  });

  it("calls closeModal on close button click", () => {
    render(
      <MealPlanLoginPopup
        isModalOpen={true}
        label="test"
        closeModal={closeModalMock}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /Close modal/i }));
    expect(closeModalMock).toHaveBeenCalled();
  });

  it("calls loadLogin on login/register button click", () => {
    render(
      <MealPlanLoginPopup
        isModalOpen={true}
        label="test"
        closeModal={closeModalMock}
      />
    );

    fireEvent.click(screen.getByText("Login / Register"));
    expect(loadLoginMock).toHaveBeenCalledWith("login");
  });

  it("does not render anything when isModalOpen is false", () => {
    const { container } = render(
      <MealPlanLoginPopup
        isModalOpen={false}
        label="test"
        closeModal={closeModalMock}
      />
    );
    expect(container).toBeEmptyDOMElement();
  });
});
