import FaqMap from "@/templates/faq/_components/FaqMap";

type DynamicComponent = React.ComponentType<any> & {
  preload?: () => void;
};

jest.mock("next/dynamic", () =>
  jest.fn(() => {
    const Component: DynamicComponent = () => null;
    Component.preload = jest.fn();
    return Component;
  })
);

describe("FaqMap", () => {
  it("should contain the key 'accordion'", () => {
    expect(Object.keys(FaqMap)).toContain("accordion");
  });

  it("should map 'accordion' to a dynamic component with preload", () => {
    const Component = FaqMap.accordion as DynamicComponent;
    expect(typeof Component).toBe("function");
    expect(Component.preload).toBeDefined();
    expect(typeof Component.preload).toBe("function");
  });
});
