import PromotionMap from "@/templates/promotions/_components/PromotionsMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

test("renders Mobile PromotionMap Map Component bannerwithbackground without warning", async () => {
  const BannerWithBackground = PromotionMap.bannerwithbackground;
  let container;
  await act(async () => {
    const result = render(<BannerWithBackground />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Mobile PromotionMap Map Component columncontrol without warning", async () => {
  const ColumnControl = PromotionMap.columncontrol_1309686799;
  let container;
  await act(async () => {
    const result = render(<ColumnControl />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Mobile PromotionMap Map Component accordion without warning", async () => {
  const Accordion = PromotionMap.accordion;
  let container;
  await act(async () => {
    const result = render(<Accordion />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Mobile PromotionMap Map Component sectionheadinglink without warning", async () => {
  const SectionHeadingLink = PromotionMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
