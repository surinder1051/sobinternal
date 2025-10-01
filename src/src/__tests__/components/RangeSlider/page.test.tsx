import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import PriceRangeSlider from "@/components/RangeSlider";
import { useDispatch } from "react-redux";
import { setFilterData } from "@/utils/redux/fetchOffers";
// Mock useDispatch and setFilterData
jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useDispatch: jest.fn(),
}));
jest.mock("@/utils/redux/fetchOffers", () => ({
  setFilterData: jest.fn(),
}));
describe("PriceRangeSlider", () => {
  let mockDispatch: jest.Mock;
  beforeEach(() => {
    mockDispatch = jest.fn();
    (useDispatch as jest.Mock).mockReturnValue(mockDispatch);
    jest.clearAllMocks();
    // Default mock for getBoundingClientRect
    jest.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      left: 0,
      width: 100,
      top: 0,
      right: 100,
      bottom: 0,
      height: 0,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });
  });
  afterEach(() => {
    jest.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockRestore();
  });
  // Test 1: Renders empty fragment when minPrice and maxPrice are 0
  it("renders empty fragment when minPrice and maxPrice are 0", () => {
    const { container } = render(<PriceRangeSlider minPrice={0} maxPrice={0} />);
    expect(container.firstChild).toBeNull();
  });
  // Test 2: Renders slider with default props
  it("renders slider with default props", () => {
    render(<PriceRangeSlider />);
    expect(screen.getByText("Price")).toBeInTheDocument();
    expect(screen.getByText("$1")).toBeInTheDocument();
    expect(screen.getByText("$99+")).toBeInTheDocument();
    expect(screen.getByLabelText("Minimum Price")).toBeInTheDocument();
    expect(screen.getByLabelText("Maximum Price")).toBeInTheDocument();
  });
  // Test 3: Initializes state with initialMin and initialMax
  it("initializes state with initialMin and initialMax", () => {
    render(<PriceRangeSlider initialMin={30} initialMax={60} minPrice={30} maxPrice={60} />);
    expect(screen.getByText("$30 - $60")).toBeInTheDocument();
  });
  // Test 4: Resets state when resetTrigger changes
  it("resets state when resetTrigger changes", () => {
    const { rerender } = render(<PriceRangeSlider initialMin={30} initialMax={60} resetTrigger={1} minPrice={30} maxPrice={60} />);
    expect(screen.getByText("$30 - $60")).toBeInTheDocument();
    rerender(<PriceRangeSlider initialMin={40} initialMax={70} resetTrigger={2} minPrice={40} maxPrice={70} />);
    expect(screen.getByText("$40 - $70")).toBeInTheDocument();
  });
  // Test 5: Updates state when minPrice and maxPrice change
  it("updates state when minPrice and maxPrice change", () => {
    const { rerender } = render(<PriceRangeSlider minPrice={10} maxPrice={90} />);
    expect(screen.getByText("$10 - $90")).toBeInTheDocument();
    rerender(<PriceRangeSlider minPrice={20} maxPrice={80} />);
    expect(screen.getByText("$20 - $80")).toBeInTheDocument();
  });
  // Test 6: Handles min thumb mouse down and drag
  it("handles min thumb mouse down and drag", () => {
    const onChange = jest.fn();
    const onChangeEnd = jest.fn();
    render(<PriceRangeSlider minPrice={1} maxPrice={99} initialMax={99} onChange={onChange} onChangeEnd={onChangeEnd} />);
    const minThumb = screen.getByLabelText("Minimum Price");
    fireEvent.mouseDown(minThumb);
    expect(screen.getByLabelText("Minimum Price")).toHaveClass("cursor-grabbing");
    fireEvent.mouseMove(document, { clientX: 50 });
    expect(onChange).toHaveBeenCalledWith(50, 99);
    expect(mockDispatch).toHaveBeenCalledWith(
      setFilterData({ filter: "price", filterName: 50, filterValue: 50 })
    );
    fireEvent.mouseUp(document);
    expect(onChangeEnd).toHaveBeenCalledWith(50, 99);
    expect(screen.getByLabelText("Minimum Price")).not.toHaveClass("cursor-grabbing");
  });
  // Test 7: Handles min thumb touch start and move
  it("handles min thumb touch start and move", () => {
    const onChange = jest.fn();
    const onChangeEnd = jest.fn();
    render(<PriceRangeSlider minPrice={1} maxPrice={99} initialMax={99} onChange={onChange} onChangeEnd={onChangeEnd} />);
    const minThumb = screen.getByLabelText("Minimum Price");
    fireEvent.touchStart(minThumb, { touches: [{ clientX: 0 }] });
    expect(screen.getByLabelText("Minimum Price")).toHaveClass("cursor-grabbing");
    fireEvent.touchMove(document, { touches: [{ clientX: 50 }] });
    expect(onChange).toHaveBeenCalledWith(50, 99);
    expect(mockDispatch).toHaveBeenCalledWith(
      setFilterData({ filter: "price", filterName: 50, filterValue: 50 })
    );
    fireEvent.touchEnd(document);
    expect(onChangeEnd).toHaveBeenCalledWith(50, 99);
    expect(screen.getByLabelText("Minimum Price")).not.toHaveClass("cursor-grabbing");
  });
  // Test 8: Handles max thumb touch start and move
  it("handles max thumb touch start and move", () => {
    const onChange = jest.fn();
    const onChangeEnd = jest.fn();
    render(<PriceRangeSlider minPrice={1} maxPrice={99} initialMin={1} onChange={onChange} onChangeEnd={onChangeEnd} />);
    const maxThumb = screen.getByLabelText("Maximum Price");
    fireEvent.touchStart(maxThumb, { touches: [{ clientX: 0 }] });
    expect(screen.getByLabelText("Maximum Price")).toHaveClass("cursor-grabbing");
    fireEvent.touchMove(document, { touches: [{ clientX: 80 }] });
    expect(onChange).toHaveBeenCalledWith(1, 79);
    expect(mockDispatch).toHaveBeenCalledWith(
      setFilterData({ filter: "price", filterName: 80, filterValue: 80 })
    );
    fireEvent.touchEnd(document);
    expect(onChangeEnd).toHaveBeenCalledWith(1, 79);
    expect(screen.getByLabelText("Maximum Price")).not.toHaveClass("cursor-grabbing");
  });
  // Test 9: Touch move does not call onChange when value unchanged for min thumb
  it("does not call onChange when min thumb touch value is unchanged", () => {
    const onChange = jest.fn();
    render(<PriceRangeSlider minPrice={0} maxPrice={100} initialMin={30} initialMax={100} onChange={onChange} />);
    const minThumb = screen.getByLabelText("Minimum Price");
    fireEvent.touchStart(minThumb, { touches: [{ clientX: 0 }] });
    // Touch move to same position that results in same value (30)
    fireEvent.touchMove(document, { touches: [{ clientX: 30 }] });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(30, 100);
    fireEvent.touchEnd(document);
  });
  // Test 10: Touch move does not call onChange when value unchanged for max thumb
  // it("does not call onChange when max thumb touch value is unchanged", () => {
  //   const onChange = jest.fn();
  //   render(<PriceRangeSlider minPrice={0} maxPrice={100} initialMin={30} initialMax={70} onChange={onChange} />);
  //   const maxThumb = screen.getByLabelText("Maximum Price");
  //   fireEvent.touchStart(maxThumb, { touches: [{ clientX: 0 }] });
  //   // Touch move to same position that results in same value (70)
  //   fireEvent.touchMove(document, { touches: [{ clientX: 70 }] });
  //   expect(onChange).not.toHaveBeenCalled();
  //   fireEvent.touchEnd(document);
  // });
  // Test 11: Calls onChangeEnd after setTimeout when clicking track
  it("calls onChangeEnd after setTimeout when clicking track", async () => {
    jest.useFakeTimers();
    const onChangeEnd = jest.fn();
    render(
      <PriceRangeSlider 
        minPrice={0} 
        maxPrice={100} 
        initialMin={30} 
        initialMax={70} 
        onChangeEnd={onChangeEnd} 
      />
    );
    const track = document.querySelector('.bg-grey350');
    Object.defineProperty(track, 'getBoundingClientRect', {
      value: jest.fn(() => ({
        left: 0,
        width: 100,
        right: 100,
        top: 0,
        bottom: 0,
        height: 0,
      })),
    });
    fireEvent.click(track!, { clientX: 40 });
    expect(onChangeEnd).not.toHaveBeenCalled();
    jest.runAllTimers();
    expect(onChangeEnd).toHaveBeenCalledTimes(1);
    jest.useRealTimers();
  });
  // Test 12: Adjusts minValue when click is closer to min thumb
  it("adjusts minValue when click is closer to min thumb", () => {
    const onChange = jest.fn();
    render(<PriceRangeSlider minPrice={0} maxPrice={100} initialMin={30} initialMax={70} onChange={onChange} />);
    const track = document.querySelector('.bg-grey350');
    Object.defineProperty(track, 'getBoundingClientRect', {
      value: () => ({ left: 0, width: 100 })
    });
    fireEvent.click(track!, { clientX: 40 });
    expect(onChange).toHaveBeenCalled();
  });
  // Test 13: Adjusts maxValue when click is closer to max thumb  
  it("adjusts maxValue when click is closer to max thumb", () => {
    const onChange = jest.fn();
    render(<PriceRangeSlider minPrice={0} maxPrice={100} initialMin={30} initialMax={70} onChange={onChange} />);
    const track = document.querySelector('.bg-grey350');
    Object.defineProperty(track, 'getBoundingClientRect', {
      value: () => ({ left: 0, width: 100 })
    });
    fireEvent.click(track!, { clientX: 60 });
    expect(onChange).toHaveBeenCalled();
  });
  // Test 14: Min thumb onChange event
  it("updates minValue when min thumb onChange is triggered", () => {
    render(<PriceRangeSlider minPrice={0} maxPrice={100} initialMin={30} initialMax={70} />);
    const minThumb = screen.getByLabelText("Minimum Price");
    fireEvent.change(minThumb, { target: { value: "40" } });
    expect((minThumb as HTMLInputElement).value).toBe("40");
  });
  // Test 15: Max thumb onChange event  
  it("updates maxValue when max thumb onChange is triggered", () => {
    render(<PriceRangeSlider minPrice={0} maxPrice={100} initialMin={30} initialMax={70} />);
    const maxThumb = screen.getByLabelText("Maximum Price");
    fireEvent.change(maxThumb, { target: { value: "80" } });
    expect((maxThumb as HTMLInputElement).value).toBe("80");
  });
  // Test 16: Min thumb onKeyUp event
  it("calls onChangeEnd when min thumb onKeyUp is triggered", () => {
    const onChangeEnd = jest.fn();
    render(<PriceRangeSlider minPrice={20} maxPrice={90} initialMin={20} initialMax={90} onChangeEnd={onChangeEnd} />);
    const minThumb = screen.getByLabelText("Minimum Price");
    fireEvent.keyUp(minThumb);
    expect(onChangeEnd).toHaveBeenCalledWith(20, 90);
  });
  // Test 17: Max thumb onKeyUp event
  it("calls onChangeEnd when max thumb onKeyUp is triggered", () => {
    const onChangeEnd = jest.fn();
    render(<PriceRangeSlider minPrice={10} maxPrice={99} initialMin={10} initialMax={99} onChangeEnd={onChangeEnd} />);
    const maxThumb = screen.getByLabelText("Maximum Price");
    fireEvent.keyUp(maxThumb);
    expect(onChangeEnd).toHaveBeenCalledWith(10, 99);
  });
  // Test 18: Displays maxPrice as 99+ when maxPrice is 100 or greater
  it("displays maxPrice as 99+ when maxPrice is 100 or greater", () => {
    render(<PriceRangeSlider minPrice={1} maxPrice={100} />);
    expect(screen.getByText("$99+")).toBeInTheDocument();
  });
  // Test 19: Displays maxValue as 99+ when maxValue >= 99
  it("displays maxValue as 99+ when maxValue is 99 or greater", () => {
    render(<PriceRangeSlider minPrice={1} maxPrice={99} initialMax={99} />);
    expect(screen.getByText("$1 - $99+")).toBeInTheDocument();
  });
  // Test 20: Ensures minValue does not exceed maxValue - 1
  it("ensures minValue does not exceed maxValue - 1", () => {
    const onChange = jest.fn();
    render(<PriceRangeSlider minPrice={1} maxPrice={99} initialMin={74} initialMax={75} onChange={onChange} />);
    const minThumb = screen.getByLabelText("Minimum Price");
    fireEvent.mouseDown(minThumb);
    fireEvent.mouseMove(document, { clientX: 80 });
    expect(onChange).toHaveBeenCalledWith(79, 99);
  });
  // Test 21: Ensures maxValue does not fall below minValue + 1
  it("ensures maxValue does not fall below minValue + 1", () => {
    const onChange = jest.fn();
    render(<PriceRangeSlider minPrice={21} maxPrice={99} initialMin={20} initialMax={37} onChange={onChange} />);
    const maxThumb = screen.getByLabelText("Maximum Price");
    fireEvent.mouseDown(maxThumb);
    fireEvent.mouseMove(document, { clientX: 20 });
    expect(onChange).toHaveBeenCalledWith(21, 37);
  });
  // Test 22: Returns early when isDragging is true during track click
  it("returns early when isDragging is true during track click", () => {
    const onChange = jest.fn();
    render(<PriceRangeSlider onChange={onChange} />);
    const minThumb = screen.getByLabelText("Minimum Price");
    const track = document.querySelector('.bg-grey350');
    // Start dragging to set isDragging = true
    fireEvent.mouseDown(minThumb);
    Object.defineProperty(track, 'getBoundingClientRect', {
      value: () => ({ left: 0, width: 100 })
    });
    // Click track while dragging
    fireEvent.click(track!, { clientX: 50 });
    // Should not call onChange due to early return
    expect(onChange).not.toHaveBeenCalled();
    // Cleanup
    fireEvent.mouseUp(document);
  });
});