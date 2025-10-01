import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import MyRecipeListPage from "@/app/[locale]/(root)/recipes/my-recipe-lists/page";

jest.mock("@/templates/recipes/MyRecipeLists", () => ({
  __esModule: true,
  default: ({ aemServerData }: any) => (
    <div data-testid="my-recipe-lists">
      <div>Success Message: {aemServerData?.successAndErrorMessages?.success}</div>
    </div>
  ),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getAemMessage",
  () =>
    jest.fn().mockResolvedValue({
      aemData: { some: "data" },
      successAndErrorMessages: { success: "Fetched successfully" },
    })
);

describe("MyRecipeListPage", () => {
  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    jest.clearAllMocks();
  });

  it("renders MyRecipeLists component with AEM data", async () => {
    const Page = await MyRecipeListPage();

    render(<>{Page}</>);

    await waitFor(() => {
      expect(screen.getByTestId("my-recipe-lists")).toBeInTheDocument();
      expect(
        screen.getByText("Success Message: Fetched successfully")
      ).toBeInTheDocument();
    });
  });
});
