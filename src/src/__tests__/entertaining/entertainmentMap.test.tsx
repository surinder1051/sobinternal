import React from "react";
import {
  getEntertainmentComponent,
  EntertainmentMap,
} from "@/templates/entertaining/_components/EntertainmentMap";
import { render, screen, cleanup } from "@testing-library/react";

jest.mock("next/dynamic", () => {
  return () =>
    function MockComponent() {
      return <div data-testid="mock-component">Mock Component</div>;
    };
});

describe("EntertainmentMap utility", () => {
  afterEach(() => {
    cleanup();
  });

  it("should return all mapped components", () => {
    const componentKeys = Object.keys(EntertainmentMap);

    componentKeys.forEach((key) => {
      const MappedComponent = getEntertainmentComponent(key);
      expect(MappedComponent).toBeDefined();

      const Component = MappedComponent as React.ComponentType;
      render(<Component />);

      const mockComponents = screen.getAllByTestId("mock-component");
      expect(mockComponents.length).toBeGreaterThan(0);

      cleanup();
    });
  });

  it("should return BannerDynamicComponent for keys starting with 'banner_'", () => {
    const MappedComponent = getEntertainmentComponent("banner_pdf");
    expect(MappedComponent).toBeDefined();

    const Component = MappedComponent as React.ComponentType;
    render(<Component />);
    expect(screen.getByTestId("mock-component")).toBeInTheDocument();
  });

  it("should return undefined for unknown keys", () => {
    const result = getEntertainmentComponent("not_existing_key");
    expect(result).toBeUndefined();
  });
});
