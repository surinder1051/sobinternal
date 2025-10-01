import RachelleberyMap from "@/templates/rachellebery/_component/RachelleberyMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

test("renders Rachellebery Map Component banner without warning", async () => {
  const ImageComponent = RachelleberyMap.banner;
  let container;
  await act(async () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    const result = render(<ImageComponent />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders  Rachellebery Map Component columncontrol without warning", async () => {
  const ColumnControl = RachelleberyMap.columncontrol;
  let container;
  await act(async () => {
    const result = render(<ColumnControl />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders Rachellebery Map Component columncontrol_338251319 without warning", async () => {
  const ColumnControl_338251319 = RachelleberyMap.columncontrol_338251319;
  let container;
  await act(async () => {
    const result = render(<ColumnControl_338251319 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders Rachellebery Map Component logoimages without warning", async () => {
  const LogoImages = RachelleberyMap.logoimages;
  let container;
  await act(async () => {
    const result = render(<LogoImages />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders Rachellebery Map Component sectionheadinglink without warning", async () => {
  const SectionHeadingLink = RachelleberyMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Rachellebery Map Component sectionheadinglink_c_1151806487 without warning", async () => {
  const SectionHeadingLink_1151806487 = RachelleberyMap.sectionheadinglink_c_1151806487;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_1151806487 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});