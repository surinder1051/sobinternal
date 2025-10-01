/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import PageWrapper from "@/templates/slugSolution/_components/PageWrapper";

describe("PageWrapper Component", () => {
  const MockComponentA = jest.fn(({ props }) => (
    <div data-testid="component-a">Component A: {props?.title}</div>
  ));
  const MockComponentB = jest.fn(({ props }) => (
    <div data-testid="component-b">Component B: {props?.label}</div>
  ));

  const mockComponentMap = (name: string) => {
    const map: Record<string, React.FC<any>> = {
      "component-a": MockComponentA,
      "component-b": MockComponentB,
    };
    return map[name];
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render all components in layout using componentMap", () => {
    const layout: any = ["component-a", "component-b"];
    const props = {
      "component-a": { title: "Hello A" },
      "component-b": { label: "Hello B" },
    };

    render(
      <PageWrapper layout={layout} componentMap={mockComponentMap} props={props} />
    );

    expect(screen.getByTestId("component-a")).toHaveTextContent("Component A: Hello A");
    expect(screen.getByTestId("component-b")).toHaveTextContent("Component B: Hello B");

    expect(MockComponentA).toHaveBeenCalledWith({ props: props["component-a"] }, {});
    expect(MockComponentB).toHaveBeenCalledWith({ props: props["component-b"] }, {});
  });

  it("should not render anything if componentMap returns undefined", () => {
    const layout: any = ["unknown-component"];
    const emptyMap = () => undefined;

    const { container } = render(
      <PageWrapper layout={layout} componentMap={emptyMap} />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("should render nothing if layout is not an array", () => {
    const { container } = render(
      <PageWrapper layout={null as unknown as string} componentMap={mockComponentMap} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("should pass undefined props if none provided for a component", () => {
    const layout : any= ["component-a"];
    const props = {}; // no props for "component-a"

    render(<PageWrapper layout={layout} componentMap={mockComponentMap} props={props} />);

    expect(screen.getByTestId("component-a")).toHaveTextContent("Component A:");
  });
});
