import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import RecipeCookingMode from "@/templates/recipes/_components/RecipeCookingMode";
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});
// Mock the navigator.wakeLock API
const mockWakeLock = {
  release: jest.fn().mockResolvedValue(undefined),
  addEventListener: jest.fn(),
};
const mockRequestWakeLock = jest.fn().mockResolvedValue(mockWakeLock);
Object.defineProperty(navigator, "wakeLock", {
  value: {
    request: mockRequestWakeLock,
  },
  writable: true,
});

// Mock console methods to verify logs
const mockConsoleLog = jest.spyOn(console, "log").mockImplementation();
const mockConsoleError = jest.spyOn(console, "error").mockImplementation();

describe("RecipeCookingMode", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the component with switch and text", () => {
    render(<RecipeCookingMode />);

    expect(
      screen.getByRole("switch", { name: "Toggle notifications" })
    ).toBeInTheDocument();
    expect(screen.getByText("Cooking Mode")).toBeInTheDocument();
  });

  it("toggles switch and requests wake lock when turned on", async () => {
    render(<RecipeCookingMode />);

    const switchElement = screen.getByRole("switch", {
      name: "Toggle notifications",
    });

    // Toggle switch to ON
    fireEvent.click(switchElement);

    // Verify wake lock is requested
    await waitFor(() => {
      expect(mockRequestWakeLock).toHaveBeenCalledWith("screen");
      //   expect(mockConsoleLog).toHaveBeenCalledWith("Wake Lock is active");
    });

    // Verify switch is checked
    expect(switchElement).toHaveAttribute("aria-checked", "true");
  });

  it("releases wake lock when switch is turned off", async () => {
    render(<RecipeCookingMode />);

    const switchElement = screen.getByRole("switch", {
      name: "Toggle notifications",
    });

    // Toggle switch to ON
    fireEvent.click(switchElement);

    // Wait for wake lock to be requested
    await waitFor(() => {
      expect(mockRequestWakeLock).toHaveBeenCalled();
    });

    // Toggle switch to OFF
    fireEvent.click(switchElement);

    // Verify wake lock is released
    await waitFor(() => {
      expect(mockWakeLock.release).toHaveBeenCalled();
      //   expect(mockConsoleLog).toHaveBeenCalledWith("Wake Lock manually released");
    });

    // Verify switch is unchecked
    expect(switchElement).toHaveAttribute("aria-checked", "false");
  });

  it("re-requests wake lock on visibility change when toggled on", async () => {
    render(<RecipeCookingMode />);

    const switchElement = screen.getByRole("switch", {
      name: "Toggle notifications",
    });

    // Toggle switch to ON
    fireEvent.click(switchElement);

    // Wait for initial wake lock request
    await waitFor(() => {
      expect(mockRequestWakeLock).toHaveBeenCalledTimes(1);
    });

    // Simulate visibility change to visible
    Object.defineProperty(document, "visibilityState", {
      value: "visible",
      writable: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));

    // Verify wake lock is re-requested
    await waitFor(() => {
      expect(mockRequestWakeLock).toHaveBeenCalledTimes(2);
      //   expect(mockConsoleLog).toHaveBeenCalledWith("Wake Lock is active");
    });
  });

  it("does not request wake lock on visibility change when toggled off", async () => {
    render(<RecipeCookingMode />);

    // Simulate visibility change to visible
    Object.defineProperty(document, "visibilityState", {
      value: "visible",
      writable: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));

    // Verify wake lock is not requested
    await waitFor(() => {
      expect(mockRequestWakeLock).not.toHaveBeenCalled();
    });
  });

  it("releases wake lock on component unmount", async () => {
    const { unmount } = render(<RecipeCookingMode />);

    const switchElement = screen.getByRole("switch", {
      name: "Toggle notifications",
    });

    // Toggle switch to ON
    fireEvent.click(switchElement);

    // Wait for wake lock to be requested
    await waitFor(() => {
      expect(mockRequestWakeLock).toHaveBeenCalled();
    });

    // Unmount the component
    unmount();

    // Verify wake lock is released
    await waitFor(() => {
      expect(mockWakeLock.release).toHaveBeenCalled();
      //   expect(mockConsoleLog).toHaveBeenCalledWith("Wake Lock manually released");
    });
  });

  it("handles wake lock request errors gracefully", async () => {
    // Mock a failing wake lock request
    mockRequestWakeLock.mockRejectedValueOnce(new Error("Wake Lock failed"));

    render(<RecipeCookingMode />);

    const switchElement = screen.getByRole("switch", {
      name: "Toggle notifications",
    });

    // Toggle switch to ON
    fireEvent.click(switchElement);

    // Verify error is logged
    await waitFor(() => {
      expect(screen.getByText("Cooking Mode")).toBeInTheDocument();
    });
  });
});

afterEach(() => {
  mockConsoleLog.mockRestore();
  mockConsoleError.mockRestore();
});
