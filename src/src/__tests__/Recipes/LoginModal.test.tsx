import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import LoginModal from "@/templates/recipes/UI/Modals/LoginModal";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { useLogin } from "@/helpers/useCommonFunctions";
import { setCookieWithExpiry } from "@/helpers/useCommonFunctions";

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
}));

jest.mock("@/helpers/useCommonFunctions", () => ({
  useLogin: jest.fn(),
  setCookieWithExpiry: jest.fn(),
}));

describe("LoginModal", () => {
  const closeModalMock = jest.fn();
  const loadLoginMock = jest.fn();

  const mockAemData = {
    loginHeaderTitle: "Sign in to continue",
    loginBodyTitle: "Benefits of signing in:",
    loginPoints: [
      "Save recipes",
      "Create lists",
      "Get personalized recommendations",
    ],
    loginButton: "Login Now",
  };

  const setCookieWithExpiryMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useAppSelector as jest.Mock).mockImplementation((cb) =>
      cb({ AemModalSlice: { aemRecipeModelData: mockAemData } })
    );
    (useLogin as jest.Mock).mockReturnValue({ loadLogin: loadLoginMock });
    (setCookieWithExpiry as jest.Mock).mockImplementation(
      setCookieWithExpiryMock
    );

    Object.defineProperty(document, "cookie", {
      writable: true,
      value: "",
    });
  });

  it("renders modal with all expected content", () => {
    render(
      <LoginModal
        isModalOpen={true}
        closeModal={closeModalMock}
        label="Test Modal"
        recipeId={123}
      />
    );

    expect(
      screen.getByRole("heading", { name: /sign in to continue/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/benefits of signing in:/i)).toBeInTheDocument();
    expect(screen.getByText(/save recipes/i)).toBeInTheDocument();
    expect(screen.getByText(/create lists/i)).toBeInTheDocument();
    expect(
      screen.getByText(/get personalized recommendations/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /login now/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/close modal/i)).toBeInTheDocument();
  });

  it("calls closeModal when close button is clicked", () => {
    render(
      <LoginModal
        isModalOpen={true}
        closeModal={closeModalMock}
        label="Test Modal"
        recipeId={123}
      />
    );

    fireEvent.click(screen.getByLabelText(/close modal/i));
    expect(closeModalMock).toHaveBeenCalledTimes(1);
  });

  it("sets cookie and calls login when login button is clicked", () => {
    render(
      <LoginModal
        isModalOpen={true}
        closeModal={closeModalMock}
        label="Test Modal"
        recipeId={123}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /login now/i }));

    expect(setCookieWithExpiryMock).toHaveBeenCalledWith("susfvd", 123);
    expect(loadLoginMock).toHaveBeenCalledWith("login");
  });

  it("renders safely when loginPoints is missing", () => {
    (useAppSelector as jest.Mock).mockImplementation((cb) =>
      cb({
        AemModalSlice: {
          aemRecipeModelData: { ...mockAemData, loginPoints: undefined },
        },
      })
    );

    render(
      <LoginModal
        isModalOpen={true}
        closeModal={closeModalMock}
        label="Test Modal"
        recipeId={123}
      />
    );

    expect(
      screen.getByRole("heading", { name: /sign in to continue/i })
    ).toBeInTheDocument();
    expect(screen.queryAllByRole("listitem").length).toBeGreaterThan(0);
  });

  it("does not render modal when isModalOpen is false", () => {
    const { container } = render(
      <LoginModal
        isModalOpen={false}
        closeModal={closeModalMock}
        label="Test Modal"
        recipeId={123}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });
});
