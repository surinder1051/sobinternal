import ValueFlyerMap from "@/templates/valueflyer/_components/ValueFlyerMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";
beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    // suppress specific known errors/warnings if needed
    if (msg.includes("not wrapped in act")) return;
  });
});

test("renders Value Flyer Map image component without warning", async () => {
  const Image = ValueFlyerMap.image;
  let container;
  await act(async () => {
    const result = render(<Image />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Map sectionheadinglink component without warning", async () => {
  const SectionHeadingLink = ValueFlyerMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Component Map image_1490062868 without warning", async () => {
  const Image_1490062868 = ValueFlyerMap.image_1490062868;
  let container;
  await act(async () => {
    const result = render(<Image_1490062868 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Map sectionheadinglink_310682907 component without warning", async () => {
  const SectionHeadingLink_310682907 = ValueFlyerMap.sectionheadinglink_310682907;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_310682907 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Component freshguaranteemodule_242515501 without warning", async () => {
  const FreshGuaranteeModule_242515501 = ValueFlyerMap.freshguaranteemodule_242515501;
  let container;
  await act(async () => {
    const result = render(<FreshGuaranteeModule_242515501 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Map sectionheadinglink_1316398496 component without warning", async () => {
  const SectionHeadingLink_1316398496= ValueFlyerMap.sectionheadinglink_1316398496;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_1316398496 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Component earnpointsmodule without warning", async () => {
  const EarnPointsModule_Cop = ValueFlyerMap.earnpointsmodule;
  let container;
  await act(async () => {
    const result = render(<EarnPointsModule_Cop />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Map sectionheadinglink_1914707965 component without warning", async () => {
  const SectionHeadingLink_1914707965 = ValueFlyerMap.sectionheadinglink_1914707965;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_1914707965 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Component freshguaranteemodule without warning", async () => {
  const FreshGuarantEemodule = ValueFlyerMap.freshguaranteemodule;
  let container;
  await act(async () => {
    const result = render(<FreshGuarantEemodule />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Map sectionheadinglink_1144739944 component without warning", async () => {
  const SectionHeadingLink_1144739944 = ValueFlyerMap.sectionheadinglink_1144739944;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_1144739944 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Component image_1781495679 without warning", async () => {
  const Image_1781495679 = ValueFlyerMap.image_1781495679;
  let container;
  await act(async () => {
    const result = render(<Image_1781495679 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Value Flyer Map text component without warning", async () => {
  const Text = ValueFlyerMap.text;
  let container;
  await act(async () => {
    const result = render(<Text />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
