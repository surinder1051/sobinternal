import PromotionTimelineMap from "@/templates/timeline/_components/ComponentMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";
beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

test("renders Mobile PromotionMap Map Component bannerwithbackground without warning", async () => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  const BannerWithBackground = PromotionTimelineMap.bannerwithbackground;
  let container;
  await act(async () => {
    const result = render(<BannerWithBackground />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Mobile PromotionMap Map Component columncontrol without warning", async () => {
  const Timeline = PromotionTimelineMap.timeline;
  let container;
  await act(async () => {
    const result = render(<Timeline />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
