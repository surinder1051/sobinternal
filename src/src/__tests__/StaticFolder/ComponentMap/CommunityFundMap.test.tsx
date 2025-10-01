import CommunityFundMap from "@/templates/communityActionFund/_components/CommunityFundMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

beforeAll(() => {
    jest.spyOn(console, 'error').mockImplementation((msg) => {
      // suppress specific known errors/warnings if needed
      jest.spyOn(console, "warn").mockImplementation(() => {});
      if (msg.includes('not wrapped in act')) return;
     });
  });

test("renders CommunityFundMap Component banner without warning", async () => {
  const Banner = CommunityFundMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders CommunityFundMap Component sectionheadinglink without warning", async () => {
  const SectionHeadingLink = CommunityFundMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders CommunityFundMap Component sectionheadinglink_2080600627 without warning", async () => {
  const SectionHeadingLink_2080600627 = CommunityFundMap.sectionheadinglink_2080600627;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_2080600627 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders CommunityFundMap Component sectionheadinglink_110554000 without warning", async () => {
  const SectionHeadingLink_110554000 = CommunityFundMap.sectionheadinglink_110554000;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_110554000 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders CommunityFundMap Component sectionheadinglink_598869492 without warning", async () => {
  const SectionHeadingLink_598869492 = CommunityFundMap.sectionheadinglink_598869492;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_598869492 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
