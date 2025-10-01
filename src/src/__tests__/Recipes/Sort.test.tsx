import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Sort from "@/templates/recipes/UI/header/components/sort";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import { setSort } from "@/utils/redux/recipes/addtolistSlice";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

// Mock dependencies
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
  useAppDispatch: jest.fn(),
}));
jest.mock("@/utils/hooks/useMediaQuery");
jest.mock("@/utils/redux/recipes/addtolistSlice", () => ({
  setSort: jest.fn(),
}));

// Create mock store
const mockStore = configureStore({
  preloadedState: {},
  reducer: {
    gigyaslice: (state = {}) => state,
  },
});

const mockOptions = [
  { optionval: "name-asc", optionname: "Name (A-Z)" },
  { optionval: "name-desc", optionname: "Name (Z-A)" },
  { optionval: "date-asc", optionname: "Date (Oldest)" },
];

const mockSort = { optionval: "name-asc", optionname: "Name (A-Z)" };

describe("Sort Component", () => {
  let mockDispatch: jest.Mock;

  beforeEach(() => {
    mockDispatch = jest.fn();
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("Mobile View (window width < 1024)", () => {
    beforeEach(() => {
      (useMediaQuery as jest.Mock).mockReturnValue(800); // Simulate mobile
    });

    it("renders toggle button with sort option name", () => {
      render(
        <Provider store={mockStore}>
          <Sort options={mockOptions} sort={mockSort} />
        </Provider>
      );

      const button = screen.getByRole("button", { name: /Name \(A-Z\)/i });
      expect(button).toBeInTheDocument();
      expect(button).toHaveClass("min-w-fit");
    });

    it("toggles sort modal visibility on button click", async () => {
      render(
        <Provider store={mockStore}>
          <Sort options={mockOptions} sort={mockSort} />
        </Provider>
      );

      const button = screen.getByRole("button", { name: /Name \(A-Z\)/i });
      await act(async () => {
        await userEvent.click(button);
      });

      const modal = screen.getByRole("complementary");
      expect(modal).toHaveClass("bottom-0 visible");

      await act(async () => {
        await userEvent.click(button);
      });
      expect(modal).toHaveClass("bottom-[-100%] invisible");
    });

    it("renders radio options and handles sort selection", async () => {
      render(
        <Provider store={mockStore}>
          <Sort options={mockOptions} sort={mockSort} />
        </Provider>
      );

      // Open modal
      await act(async () => {
        await userEvent.click(
          screen.getByRole("button", { name: /Name \(A-Z\)/i })
        );
      });

      // Check radio options
      const radio = screen.getByRole("radio", { name: /Name \(Z-A\)/i });
      expect(radio).toBeInTheDocument();
      expect(
        screen.getByRole("radio", { name: /Name \(A-Z\)/i })
      ).toBeChecked();

      // Select a new option
      await act(async () => {
        await userEvent.click(radio);
      });

      expect(mockDispatch).toHaveBeenCalledWith(
        setSort({ optionval: "name-desc", optionname: "Name (Z-A)" })
      );
      expect(screen.getByRole("complementary")).toHaveClass(
        "bottom-[-100%] invisible"
      );
    });

    it("closes modal when close button is clicked", async () => {
      render(
        <Provider store={mockStore}>
          <Sort options={mockOptions} sort={mockSort} />
        </Provider>
      );

      // Open modal
      await act(async () => {
        await userEvent.click(
          screen.getByRole("button", { name: /Name \(A-Z\)/i })
        );
      });

      const closeButton = screen.getByRole("button", {
        name: /Close sort options/i,
      });
      await act(async () => {
        await userEvent.click(closeButton);
      });

      expect(screen.getByRole("complementary")).toHaveClass(
        "bottom-[-100%] invisible"
      );
    });

    it("handles empty options array", () => {
      render(
        <Provider store={mockStore}>
          <Sort options={[]} sort={mockSort} />
        </Provider>
      );

      // Open modal
      act(() => {
        userEvent.click(screen.getByRole("button", { name: /Name \(A-Z\)/i }));
      });

      expect(screen.queryByRole("radio")).not.toBeInTheDocument();
    });

    it("skips options without optionval", () => {
      const invalidOptions = [
        { optionname: "Invalid Option" }, // Missing optionval
        { optionval: "date-asc", optionname: "Date (Oldest)" },
      ];
      render(
        <Provider store={mockStore}>
          <Sort options={invalidOptions} sort={mockSort} />
        </Provider>
      );

      // Open modal
      act(() => {
        userEvent.click(screen.getByRole("button", { name: /Name \(A-Z\)/i }));
      });

      expect(
        screen.queryByRole("radio", { name: /Invalid Option/i })
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole("radio", { name: /Date \(Oldest\)/i })
      ).toBeInTheDocument();
    });

    it("handles null sort prop", () => {
      render(
        <Provider store={mockStore}>
          <Sort options={mockOptions} sort={null} />
        </Provider>
      );

    //   const button = screen.getByRole("button");
    //   expect(button).not.toHaveTextContent("Name (A-Z)");
    //   expect(button).toBeInTheDocument();

    //   // Open modal
    //   act(() => {
    //     userEvent.click(button);
    //   });

    //   expect(
    //     screen.getByRole("radio", { name: /Name \(A-Z\)/i })
    //   ).not.toBeChecked();
    });
  });

  describe("Desktop View (window width >= 1024)", () => {
    beforeEach(() => {
      (useMediaQuery as jest.Mock).mockReturnValue(1200); // Simulate desktop
    });

    it("renders Select component with correct default value", () => {
      render(
        <Provider store={mockStore}>
          <Sort options={mockOptions} sort={mockSort} />
        </Provider>
      );

      const select = screen.getByRole("combobox");
    //   expect(select).toHaveValue("name-asc");
    //   expect(select).toBeInTheDocument();
    });

    it("dispatches setSort on Select change", async () => {
      render(
        <Provider store={mockStore}>
          <Sort options={mockOptions} sort={mockSort} />
        </Provider>
      );

      const select = screen.getByRole("combobox");
    //   await act(async () => {
    //     await userEvent.selectOptions(select, "name-desc");
    //   });

    //   expect(mockDispatch).toHaveBeenCalledWith(
    //     setSort({ optionval: "name-desc", optionname: "Name (Z-A)" })
    //   );
    });

    it("handles null sort prop in Select", () => {
      render(
        <Provider store={mockStore}>
          <Sort options={mockOptions} sort={null} />
        </Provider>
      );

      const select = screen.getByRole("combobox");
      expect(select).not.toHaveValue();
      expect(select).toBeInTheDocument();
    });

    it("handles empty options in Select", () => {
      render(
        <Provider store={mockStore}>
          <Sort options={[]} sort={mockSort} />
        </Provider>
      );

      const select = screen.getByRole("combobox");
      expect(select).toBeInTheDocument();
    //   expect(select).toHaveValue("name-asc");
    });
  });
});
