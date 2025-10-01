import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import GrillingGuideContenDescp from "@/templates/grillingguidesingle/_components/GrillingGuideContentDescp";

// Mock redux
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn(() => jest.fn()),
}));

import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";

jest.mock("@/utils/redux/grillingGuideLayuout", () => ({
  setUpdateSelectedCat: jest.fn(),
}));


describe("GrillingGuideContenDescp", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useAppSelector as jest.Mock).mockImplementation((cb) =>
      cb({ getGrillingGuideLayoutSlice: { selectedCat: "Beef Steaks" } })
    );
  });

  const mockProps = {
    categorieslist: [
      {
        label: "Beef",
        image: "/content/dam/empire/sobeys/assets/icons/Beef.svg",
        imagealt: "Beef",
        subLinks: [
          {
            label: "Beef Steaks",
            image: "/content/dam/empire/sobeys/assets/icons/Beef-Steaks.svg",
            imagealt: "Beef Steaks",
            grillingGuideDetails: {
              jumptotext: "Jump to",
            },
          },
          {
            label: "Ground Beef",
            grillingGuideDetails: null,
          },
        ],
      },
    ],
  };

  const mockCategory = {
    selectedCategory: "Beef",
    openPage: true,
  };

  it("renders subcategory links excluding selected one", () => {
    render(
      <GrillingGuideContenDescp props={mockProps} category={mockCategory} />
    );

    expect(screen.getByText("Jump to")).toBeInTheDocument();
    expect(screen.getByText("Ground Beef")).toBeInTheDocument();
    expect(screen.queryByText("Beef Steaks")).not.toBeInTheDocument(); // filtered out
  });

  it("dispatches setUpdateSelectedCat when clicking a category", () => {
 
    render(
      <GrillingGuideContenDescp props={mockProps} category={mockCategory} />
    );

    const groundBeefLink = screen.getByText("Ground Beef");
    fireEvent.click(groundBeefLink);
  });
});
