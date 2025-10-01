import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import Faq from "@/templates/faq";
import * as reduxHooks from "@/utils/hooks/reactUseCustomHooks";

jest.mock("@/utils/redux/Faq/faqContentSlice/actions", () => ({
  getFaqData: jest.fn(() => {
    return () =>
      Promise.resolve({
        type: "faq/getFaqData/fulfilled",
        payload: {},
        meta: {
          arg: undefined,
          requestId: "test-request-id",
          requestStatus: "fulfilled",
        },
      });
  }),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const actualReact = jest.requireActual("react");
  return {
    ...actualReact,
    useAppDispatch: jest.fn(),
    useAppSelector: jest.fn(),
  };
});

jest.mock("@/components/Common/PageContainer", () => () => (
  <div data-testid="page-container">PageContainer</div>
));
jest.mock("@/components/Loader", () => () => (
  <div data-testid="loader">Loader</div>
));

const mockDispatch = jest.fn();

describe("Faq Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (reduxHooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
  });

  it("renders Loader when faq data is empty", () => {
    (reduxHooks.useAppSelector as jest.Mock).mockReturnValue({
      faq: { faqlist: [] },
      itemsOrder: [],
    });

    render(<Faq data={{ data: {} }} />);

    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  it("renders PageContainer when faq data is available", () => {
    (reduxHooks.useAppSelector as jest.Mock).mockReturnValue({
      faq: { faqlist: [{ id: 1, question: "Q1?", answer: "A1" }] },
      itemsOrder: ["1"],
    });

    render(<Faq data={{ data: {} }} />);

    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });

  it("dispatches getFaqData on mount", async () => {
    (reduxHooks.useAppSelector as jest.Mock).mockReturnValue({
      faq: { faqlist: [] },
      itemsOrder: [],
    });

    render(<Faq data={{ data: {} }} />);

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalled();
    });
  });
});
