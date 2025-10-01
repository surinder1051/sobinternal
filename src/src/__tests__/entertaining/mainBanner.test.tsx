import { render, screen } from "@testing-library/react";
import MainBanner from "@/templates/entertaining/_components/MainBanner";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import React from "react";

beforeAll(() => {
  process.env.NEXT_PUBLIC_AEM_PATH_URL = "https://example.com";
});

const mockState = {
  entertainingDataSlice: {
    Banner: {
      image: "/test-banner.jpg",
      title: "Test Banner Title",
      description: "This is a test description.",
      link: "/test-link",
      linktitle: "Click Here",
      linktarget: "_blank",
      linkAreaLabel: "Test Link Area",
    },
  },
};

const renderWithStore = (ui: React.ReactNode) => {
  const store = configureStore({
    reducer: {
      entertainingDataSlice: () => mockState.entertainingDataSlice,
    },
  });

  return render(<Provider store={store}>{ui}</Provider>);
};

describe("MainBanner Component", () => {
  it("renders banner title, description, and button correctly", () => {
    renderWithStore(
      <MainBanner
        props={{
          image: "/test-banner.jpg",
          title: "Test Banner Title",
          description: "This is a test description.",
          link: "/test-link",
          linktitle: "Click Here",
          linktarget: "_blank",
          linkAreaLabel: "Test Link Area",
        }}
      />
    );

    expect(
      screen.getByRole("heading", { name: /Test Banner Title/i })
    ).toBeInTheDocument();

    expect(screen.getByText(/This is a test description/i)).toBeInTheDocument();

    const link = screen.getByText(/Click Here/i);
    expect(link).toBeInTheDocument();

    expect(link.closest("a")).toHaveAttribute("href", "/test-link");
    expect(link.closest("a")).toHaveAttribute("target", "_blank");
  });
});
