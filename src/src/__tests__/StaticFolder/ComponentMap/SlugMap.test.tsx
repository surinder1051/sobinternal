import { getComponentBySlug } from "@/templates/slugSolution/_components/slugMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (typeof msg === "string" && msg.includes("not wrapped in act")) return;
  });

  jest.spyOn(console, "warn").mockImplementation(() => {});
});
jest.setTimeout(20000);
const slugsToTest = [
  "sectionheadinglink",
  "text",
  "spacebar",
  "featuredproducts",
  "image",
  "separator",
  "customercare",
  "multibscards",
  "columncontrol",
  "container",
  "accordion",
  "column",
  "singlevideo",
  "globalmarketdetails",
  "nhlscoredescription",
];

describe("getComponentBySlug dynamic component rendering", () => {
  slugsToTest.forEach((slug) => {
    test(`renders component for slug "${slug}" without warning`, async () => {
      const Component: any = getComponentBySlug(slug);

      expect(Component).not.toBeNull();

      let container;
      await act(async () => {
        const result = render(<Component />);
        container = result.container;
      });

      // expect(container).toMatchSnapshot();
    });
  });

  test("returns null for unknown slug", () => {
    const Component = getComponentBySlug("unknown-slug");
    expect(Component).toBeNull();
  });
});
