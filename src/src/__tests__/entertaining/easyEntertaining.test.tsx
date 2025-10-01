import { render, screen } from "@testing-library/react";
import EasyEntertaining from "@/templates/entertaining/_components/EasyEntertaining";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import React from "react";

jest.mock("@/helpers/useCommonFunctions", () => ({
  parseHtml: (html: string) => html,
}));
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img {...props} />
));

beforeAll(() => {
  process.env.NEXT_PUBLIC_AEM_PATH_URL = "https://example.com";
});

const getMockStore = (iconCard: any) =>
  configureStore({
    reducer: {
      entertainingDataSlice: () => ({
        IconCard: iconCard,
      }),
    },
  });

const renderWithStore = (ui: React.ReactNode, iconCard: any) => {
  const store = getMockStore(iconCard);
  return render(<Provider store={store}>{ui}</Provider>);
};

describe("EasyEntertaining Component", () => {
  const fullData = {
    heading: "Easy Entertaining",
    description:
      "Choose a wide variety of freshly prepared trays, order & pay online. Your order will be ready for pick up in-store in 24 hours.",
    iconslist: [
      {
        image: "/icon1.jpg",
        imagealt: "Icon 1 Alt",
        label: "Appetizers",
        description: "Start your party right.",
      },
      {
        image: "/icon2.jpg",
        imagealt: "Icon 2 Alt",
        label: "Main Course",
        description: "Satisfy every guest.",
      },
      {
        image: "/icon3.jpg",
        imagealt: "Icon 3 Alt",
        label: "Desserts",
        description: "End on a sweet note.",
      },
    ],
    bottomheading: "Entertain with Ease",
    bottomdesc:
      "<p>Delicious ideas</p><br />To impress your guests<br/>And enjoy stress-free hosting",
  };

  it("renders all content including cards and bottom text lines", () => {
    renderWithStore(<EasyEntertaining props={fullData} />, fullData);

    expect(
      screen.getByRole("heading", { name: /Easy Entertaining/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Choose a wide variety of freshly prepared trays/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /Appetizers/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Main Course/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Desserts/i })
    ).toBeInTheDocument();

    expect(screen.getByText(/Start your party right/i)).toBeInTheDocument();
    expect(screen.getByText(/Satisfy every guest/i)).toBeInTheDocument();
    expect(screen.getByText(/End on a sweet note/i)).toBeInTheDocument();

    const images = screen.getAllByRole("img");
    expect(images.length).toBe(3);
    expect(images[0]).toHaveAttribute("src", "https://example.com/icon1.jpg");
    expect(images[2]).toHaveAttribute("alt", "Icon 3 Alt");

    expect(
      screen.getByRole("heading", { name: /Entertain with Ease/i })
    ).toBeInTheDocument();

    [
      "Delicious ideas",
      "To impress your guests",
      "And enjoy stress-free hosting",
    ].forEach((line) => {
      expect(
        screen.getAllByText((_, el) => !!el?.textContent?.includes(line)).length
      ).toBeGreaterThan(0);
    });
  });

  it("renders correctly when iconslist is empty", () => {
    const emptyListData = { ...fullData, iconslist: [] };
    renderWithStore(<EasyEntertaining props={emptyListData} />, emptyListData);

    expect(screen.getByText("Easy Entertaining")).toBeInTheDocument();

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /Appetizers/i })
    ).not.toBeInTheDocument();
  });

  it("renders nothing when IconCard is null", () => {
    renderWithStore(<EasyEntertaining props={null} />, null);

    expect(screen.queryByText(/Easy Entertaining/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Entertain with Ease/i)).not.toBeInTheDocument();
    expect(screen.queryAllByRole("img")).toHaveLength(0);
  });
});
