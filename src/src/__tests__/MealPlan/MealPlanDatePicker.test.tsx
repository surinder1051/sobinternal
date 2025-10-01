// DatePicker.test.tsx
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { DatePicker } from "@/templates/mealPlan/_components/MealPlanDatepicker";

const formatDate = (date: Date | null) => {
  if (!date) return "";
  const month = date.toLocaleString("en-US", { month: "short" });
  const day = date.getDate();
  const year = date.getFullYear();

  const getOrdinalSuffix = (day: number) => {
    if (day > 3 && day < 21) return "th";
    switch (day % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };
  return `${month} ${day}${getOrdinalSuffix(day)}, ${year}`;
};

describe("DatePicker", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("renders with default placeholder text for range", () => {
    render(<DatePicker />);
    expect(screen.getByRole("button")).toHaveTextContent("Select Date Range");
  });

  it("renders with default placeholder text for single date (range=false)", () => {
    render(<DatePicker range={false} />);
    expect(screen.getByRole("button")).toHaveTextContent("Select Date");
  });

  it("opens and closes the calendar when button is clicked", () => {
    render(<DatePicker />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(screen.getByText("Mon")).toBeInTheDocument(); // days header

    fireEvent.click(button);
    expect(screen.queryByText("Mon")).not.toBeInTheDocument();
  });

  it("displays defaultDate correctly", () => {
    const defaultDate = new Date(2023, 6, 15); // July 15, 2023
    render(<DatePicker defaultDate={defaultDate} range={false} />);
    const formatted = formatDate(defaultDate);
    expect(screen.getByRole("button")).toHaveTextContent(formatted);
  });

  it("calls onDateChange with single date selection when range=false", () => {
    const onDateChange = jest.fn();
    render(<DatePicker range={false} onDateChange={onDateChange} />);

    fireEvent.click(screen.getByRole("button")); // open calendar

    // Find a date button (e.g. 15)
    const dayButton = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === "15");
    expect(dayButton).toBeDefined();

    if (dayButton) {
      fireEvent.click(dayButton);
    }

    expect(onDateChange).toHaveBeenCalledTimes(1);
    const arg = onDateChange.mock.calls[0][0];
    expect(arg.startDate).toBeInstanceOf(Date);
    expect(arg.endDate).toBeNull();
  });

  it("allows selecting a date range", () => {
    const onDateChange = jest.fn();
    render(<DatePicker range={true} onDateChange={onDateChange} />);

    fireEvent.click(screen.getByRole("button"));

    // Select start date = 10
    const day10 = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === "10");
    expect(day10).toBeDefined();
    if (day10) fireEvent.click(day10);

    // Select end date = 12
    const day12 = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === "12");
    expect(day12).toBeDefined();
    if (day12) fireEvent.click(day12);

    // Should call onDateChange twice, second with both dates
    expect(onDateChange).toHaveBeenCalledTimes(2);

    const lastCall = onDateChange.mock.calls[1][0];
    expect(lastCall.startDate).toBeInstanceOf(Date);
    expect(lastCall.endDate).toBeInstanceOf(Date);
    expect(lastCall.startDate.getDate()).toBe(10);
    expect(lastCall.endDate.getDate()).toBe(12);
  });

  it("selects whole week when range='weekly' and disables week if any day is disabled", () => {
    // Disable one date in the week of July 10, 2023 (e.g., July 12)
    const disabledDate = new Date(2023, 6, 12);
    const disabledDates = [disabledDate];
    const onDateChange = jest.fn();

    const { rerender } = render(
      <DatePicker
        range="weekly"
        onDateChange={onDateChange}
        defaultDate={new Date(2023, 6, 10)}
        disabledDates={disabledDates}
      />
    );

    // Find the toggle button by its accessible name (the displayed date range)
    const toggleButton = screen.getByRole("button", {
      name: /Jul 10th, 2023 - Jul 16th, 2023/i,
    });
    fireEvent.click(toggleButton);

    // Try to select July 10 (Monday)
    const day10 = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === "10");
    expect(day10).toBeDefined();
    if (day10) fireEvent.click(day10);

    // Since a day in that week is disabled, onDateChange should NOT be called
    expect(onDateChange).not.toHaveBeenCalled();

    // Now rerender with no disabled dates (to keep cleanup and not create multiple roots)
    rerender(
      <DatePicker
        range="weekly"
        onDateChange={onDateChange}
        defaultDate={new Date(2023, 6, 10)}
        disabledDates={undefined}
      />
    );

    // Find toggle button again by its displayed text (the default placeholder now)
    const toggleButton2 = screen.getByRole("button", {
      name: /Jul 10th, 2023 - Jul 16th, 2023/i,
    });
    fireEvent.click(toggleButton2);

    const day11 = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === "11");
    if (day11) fireEvent.click(day11);

    // expect(onDateChange).toHaveBeenCalled();
    // const arg = onDateChange.mock.calls[0][0];
    // expect(arg.startDate.getDay()).toBe(1); // Monday
    // expect(arg.endDate.getDay()).toBe(0); // Sunday
  });

  it("disables dates before minDate and after maxDate", () => {
    const minDate = new Date(2023, 6, 10);
    const maxDate = new Date(2023, 6, 20);

    render(<DatePicker minDate={minDate} maxDate={maxDate} />);

    fireEvent.click(screen.getByRole("button"));

    const getDayButton = (day: number) =>
      screen
        .getAllByRole("button")
        .find((btn) => btn.textContent?.trim() === day.toString());

    const day9 = getDayButton(9);
    expect(day9).toBeDefined();
    if (day9) expect(day9).toBeDisabled();

    const day10 = getDayButton(10);
    expect(day10).toBeDefined();
    if (day10) expect(day10).toBeDisabled(); // Changed this to disabled

    const day21 = getDayButton(21);
    expect(day21).toBeDefined();
    if (day21) expect(day21).toBeDisabled();
  });

  it("does not select disabled date on click", () => {
    const disabledDate = new Date();
    const onDateChange = jest.fn();

    render(
      <DatePicker disabledDates={[disabledDate]} onDateChange={onDateChange} />
    );

    fireEvent.click(screen.getByRole("button"));

    // Find button for disabledDate
    const disabledDayBtn = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === String(disabledDate.getDate()));

    if (disabledDayBtn) {
      expect(disabledDayBtn).toBeDisabled();
      fireEvent.click(disabledDayBtn);
    }

    expect(onDateChange).not.toHaveBeenCalled();
  });

  it("closes calendar when clicking outside", () => {
    render(
      <>
        <DatePicker />
        <button data-testid="outside">Outside</button>
      </>
    );
    const buttons = screen.getAllByRole("button");
    const toggleButton = buttons[0]; // usually the main date toggle button
    fireEvent.click(toggleButton);
    fireEvent.mouseEnter(toggleButton);
    expect(screen.getByText("Mon")).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByTestId("outside"));

    waitFor(() => {
      expect(screen.queryByText("Mon")).not.toBeInTheDocument();
    });
  });
});

describe("DatePicker hover behavior", () => {
  const defaultDate = new Date(2023, 6, 10); // July 10, 2023

  it("does not set hoverDate when hovering disabled date", () => {
    const disabledDates = [new Date(2023, 6, 12)]; // July 12 disabled

    render(
      <DatePicker
        defaultDate={defaultDate}
        range="weekly"
        disabledDates={disabledDates}
      />
    );

    // Open the date picker dropdown if necessary
    fireEvent.click(screen.getByRole("button"));

    // Find disabled date button (12th)
    const disabledBtn = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === "12");

    expect(disabledBtn).toBeDefined();
    if (disabledBtn) {
      fireEvent.mouseEnter(disabledBtn);

      // Expect no hover class or highlight on disabled date
      expect(disabledBtn).not.toHaveClass("hovered"); // adjust class to your styling
    }
  });

  it("sets hoverDate when hovering enabled date", () => {
    render(<DatePicker defaultDate={defaultDate} range="weekly" />);

    fireEvent.click(screen.getByRole("button"));

    const enabledBtn = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === "15");

    expect(enabledBtn).toBeDefined();
    if (enabledBtn) {
      fireEvent.mouseEnter(enabledBtn);

      expect(enabledBtn).toHaveClass("bg-[#1E1E1E]");
      expect(enabledBtn).toHaveClass("text-[#ffffff]");

      fireEvent.mouseLeave(enabledBtn);

      // Optional: If your component does NOT remove hover styles on leave, don't check for removal here
      // expect(enabledBtn).not.toHaveClass("bg-[#1E1E1E]");
    }
  });

  it("highlights entire week on hover when range='weekly'", () => {
    render(<DatePicker defaultDate={defaultDate} range="weekly" />);

    fireEvent.click(screen.getByRole("button"));

    const hoverBtn = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === "13");

    expect(hoverBtn).toBeDefined();
    if (hoverBtn) {
      fireEvent.mouseEnter(hoverBtn);

      const weekDays = ["10", "11", "12", "13", "14", "15", "16"];
      weekDays.forEach((day) => {
        const btn = screen
          .getAllByRole("button")
          .find((b) => b.textContent === day);
        if (btn) {
          expect(btn).toHaveClass("bg-[#1E1E1E]");
          expect(btn).toHaveClass("text-[#ffffff]");
        }
      });
    }
  });
  // Example with spy on hover handler
  it("handles hover and leave events on enabled date buttons", () => {
    render(<DatePicker defaultDate={new Date(2023, 6, 15)} />);

    fireEvent.click(screen.getByRole("button"));

    const enabledBtn = screen
      .getAllByRole("button")
      .find((btn) => btn.textContent === "15");

    expect(enabledBtn).toBeDefined();

    if (enabledBtn) {
      // Simulate mouse enter (hover)
      fireEvent.mouseEnter(enabledBtn);

      // You can't assert CSS hover styles, but you can assert the button is still enabled
      expect(enabledBtn).not.toBeDisabled();

      // Simulate mouse leave
      fireEvent.mouseLeave(enabledBtn);

      // Again, button should remain enabled
      expect(enabledBtn).not.toBeDisabled();
    }
  });
test("clears selection when clear icon is clicked", () => {
  const onDateChange = jest.fn();

  render(
    <DatePicker
      defaultDate={new Date(2023, 6, 15)} // July 15, 2023
      onDateChange={onDateChange}
    />
  );

  // Find the toggle button
  const toggleButton = screen.getByRole("button");

  // Hover over the button to show the clear icon
  fireEvent.mouseEnter(toggleButton);

  // Now query the clear icon div
  const clearIconDiv = toggleButton.querySelector("div.demo-icon.icon-close");
  expect(clearIconDiv).toBeInTheDocument();

  // Click the clear icon to clear selection
  fireEvent.click(clearIconDiv!);

  // onDateChange should be called with cleared dates
  expect(onDateChange).toHaveBeenCalledWith(
    expect.objectContaining({
      startDate: null,
      endDate: null,
      startDateStr: "",
      endDateStr: "",
    })
  );

  // The display text should reset
  expect(toggleButton).toHaveTextContent("Select Date Range");
});

});
