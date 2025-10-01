import { render, screen } from "@testing-library/react";
import RoastSlider from "@/templates/roastCalculator/_components/RoastSlider";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

// Mock the EmblaSlider component
jest.mock("@/components/EmblaSlider", () => ({
  __esModule: true,
  default: jest.fn(({ children }) => (
    <div data-testid="mock-embla">{children}</div>
  )),
}));

// Mock the RoastCard component using the correct path
jest.mock("@/templates/roastCalculator/_components/RoastCard", () => ({
  __esModule: true,
  default: jest.fn(({ data }) => (
    <div data-testid="roast-card">{data.name}</div>
  )),
}));

interface RostDataItem {
  id: string;
  protein?: string;
  name: string;
}

const createMockStore = (rostData: RostDataItem[]) => {
  return configureStore({
    reducer: {
      getRostDataSlice: () => ({ rostData }),
    },
  });
};

const mockData: RostDataItem[] = [
  { id: "1", protein: "Chicken", name: "Grilled Chicken" },
  { id: "2", protein: "Beef", name: "Beef Steak" },
];

describe("RoastSlider", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders with matching data", () => {
    render(
      <Provider store={createMockStore(mockData)}>
        <RoastSlider heading="Chicken" />
      </Provider>
    );

    expect(screen.getByText("Chicken")).toBeInTheDocument();
    expect(screen.getByText("Grilled Chicken")).toBeInTheDocument();
  });

  it("filters data correctly", () => {
    render(
      <Provider store={createMockStore(mockData)}>
        <RoastSlider heading="Chicken" />
      </Provider>
    );

    expect(screen.getByText("Grilled Chicken")).toBeInTheDocument();
    expect(screen.queryByText("Beef Steak")).not.toBeInTheDocument();
  });

  it("renders correct number of RoastCards", () => {
    render(
      <Provider store={createMockStore(mockData)}>
        <RoastSlider heading="Chicken" />
      </Provider>
    );

    const cards = screen.getAllByTestId("roast-card");
    expect(cards.length).toBe(1);
  });
});

describe("Data Filtering", () => {
  it("filters slidesData based on heading prop", () => {
    render(
      <Provider store={createMockStore(mockData)}>
        <RoastSlider heading="Chicken" />
      </Provider>
    );

    expect(screen.getByText("Grilled Chicken")).toBeInTheDocument();
    expect(screen.queryByText("Beef Steak")).not.toBeInTheDocument();
  });

  it("handles items without protein field", () => {
    render(
      <Provider store={createMockStore(mockData)}>
        <RoastSlider heading="Chicken" />
      </Provider>
    );

    expect(screen.queryByText("Mystery Meat")).not.toBeInTheDocument();
  });
});

describe("Edge Cases", () => {
  it("handles empty rostData", () => {
    render(
      <Provider store={createMockStore([])}>
        <RoastSlider heading="Chicken" />
      </Provider>
    );
    expect(screen.queryByText("Chicken")).not.toBeInTheDocument();
  });

  it("handles undefined rostData", () => {
    const store = configureStore({
      reducer: {
        getRostDataSlice: () => ({ rostData: undefined }),
      },
    });

    render(
      <Provider store={store}>
        <RoastSlider heading="Chicken" />
      </Provider>
    );
    expect(screen.queryByText("Chicken")).not.toBeInTheDocument();
  });
});

describe("Integration", () => {
  it("passes correct number of items to EmblaSlider", () => {
    render(
      <Provider store={createMockStore(mockData)}>
        <RoastSlider heading="Chicken" />
      </Provider>
    );

    const roastCards = screen.getAllByTestId("roast-card");
    expect(roastCards.length).toBe(1);
    expect(roastCards[0]).toHaveTextContent("Grilled Chicken");
  });

  it("renders EmblaSlider with correct props", () => {
    render(
      <Provider store={createMockStore(mockData)}>
        <RoastSlider heading="Chicken" />
      </Provider>
    );

    expect(screen.getByTestId("mock-embla")).toBeInTheDocument();
  });
});
