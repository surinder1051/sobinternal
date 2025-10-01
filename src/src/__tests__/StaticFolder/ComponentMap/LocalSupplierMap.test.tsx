import LocalSupplierMap from "@/templates/localSupplier/_components/ComponentMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

test("renders LocalSupplierMap Component banner without warning", async () => {
  const Banner = LocalSupplierMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders LocalSupplierMap Component imgvideocontentblock without warning", async () => {
  const ImgvVdeoContentBlock = LocalSupplierMap.imgvideocontentblock;
  let container;
  await act(async () => {
    const result = render(<ImgvVdeoContentBlock />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders LocalSupplierMap Component banner_761089718 without warning", async () => {
  const Banner_761089718 = LocalSupplierMap.banner_761089718;
  let container;
  await act(async () => {
    const result = render(<Banner_761089718 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
// test("renders LocalSupplierMap Component testimonial without warning", async () => {
//   const Testimonial = LocalSupplierMap.testimonial;
//   let container;
//   await act(async () => {
//     const result = render(<Testimonial />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });
test("renders LocalSupplierMap Component tabs without warning", async () => {
  const Tabs = LocalSupplierMap.tabs;
  let container;
  await act(async () => {
    const result = render(<Tabs />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders LocalSupplierMap Component accordion without warning", async () => {
  const Accordion = LocalSupplierMap.accordion;
  let container;
  await act(async () => {
    const result = render(<Accordion />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders LocalSupplierMap Component columncontrol without warning", async () => {
  const ColumnControl = LocalSupplierMap.columncontrol;
  let container;
  await act(async () => {
    const result = render(< ColumnControl/>);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders LocalSupplierMap Component sectionheadinglink without warning", async () => {
  const SectionHeadingLink = LocalSupplierMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
