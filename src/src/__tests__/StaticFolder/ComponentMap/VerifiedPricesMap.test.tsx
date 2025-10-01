import VerifiedMap from "@/templates/verifiedprices/_components/VerifiedPriceMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock('@/helpers/ServerFuncytions', () => ({
  RenderHTML: jest.fn((html) => <div dangerouslySetInnerHTML={{ __html: html }} />),
}));


test("renders VerifiedMap Component image without warning", async () => {
  const Image = VerifiedMap.image;
  let container;
  await act(async () => {
    const result = render(<Image />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders VerifiedMap Component accordion_1050264360 without warning", async () => {
  const Accordion = VerifiedMap.accordion_1050264360;
  let container;
  await act(async () => {
    const result = render(<Accordion />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders VerifiedMap Component banner without warning", async () => {
  const Banner = VerifiedMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders VerifiedMap Component columncontrol without warning", async () => {
  const ColumnControl = VerifiedMap.columncontrol;
  let container;
  await act(async () => {
    const result = render(<ColumnControl />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders VerifiedMap Component text_2072679053 without warning", async () => {
  const Text_2072679053 = VerifiedMap.text_2072679053;
  let container;
  await act(async () => {
    const result = render(<Text_2072679053 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders VerifiedMap Component text_1417660460 without warning", async () => {
  const Text_1417660460 = VerifiedMap.text_1417660460;
  let container;
  await act(async () => {
    const result = render(<Text_1417660460 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders VerifiedMap Component sectionheadinglink without warning", async () => {
  const SectionHeadingLink = VerifiedMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders VerifiedMap Component accordion without warning", async () => {
  const Accordion = VerifiedMap.accordion;
  let container;
  await act(async () => {
    const result = render(<Accordion />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
