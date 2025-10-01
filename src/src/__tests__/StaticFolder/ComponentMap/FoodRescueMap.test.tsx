import FoodRescueMap from "@/templates/foodrescue/_components/ComponentMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";
beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

test("renders FoodRescueMap Component image without warning", async () => {
  const Image = FoodRescueMap.image;
  let container;
  await act(async () => {
    const result = render( < Image />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders FoodRescueMap Component Text without warning", async () => {
  const Text = FoodRescueMap.text;
  let container;
  await act(async () => {
    const result = render(<Text />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders FoodRescueMap Component banner without warning", async () => {
  const Banner = FoodRescueMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

// need to confirm
// test("renders FoodRescueMap Component videoslider without warning", async () => {
//     jest.spyOn(console, "warn").mockImplementation(() => {});
//   const VideoSlider = FoodRescueMap.videoslider;
//   let container;
//   await act(async () => {
//     const result = render(<VideoSlider />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });
test("renders FoodRescueMap Component foodrescueoverlaycar without warning", async () => {
  const FoodRescueOverLaycar = FoodRescueMap.foodrescueoverlaycar;
  let container;
  await act(async () => {
    const result = render(<FoodRescueOverLaycar />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders FoodRescueMap Component ourpartfoodrescue without warning", async () => {
  const OurPartFoodRescue = FoodRescueMap.ourpartfoodrescue;
  let container;
  await act(async () => {
    const result = render(<OurPartFoodRescue />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders FoodRescueMap Component image_724535262 without warning", async () => {
  const Image_724535262 = FoodRescueMap.image_724535262;
  let container;
  await act(async () => {
    const result = render(<Image_724535262 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders FoodRescueMap Component columncontrol without warning", async () => {
  const ColumnControl = FoodRescueMap.columncontrol;
  let container;
  await act(async () => {
    const result = render(<ColumnControl />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
// test("renders FoodRescueMap Component sectionheadinglink_323528394 without warning", async () => {
//   const SectionHeadingLink_323528394 = FoodRescueMap.sectionheadinglink_323528394;
//   let container;
//   await act(async () => {
//     const result = render(<SectionHeadingLink_323528394 />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });
test("renders FoodRescueMap Component separator without warning", async () => {
  const Separator = FoodRescueMap.separator;
  let container;
  await act(async () => {
    const result = render(<Separator />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders FoodRescueMap Component columncontrol_1544648799 without warning", async () => {
  const ColumnControl_1544648799 = FoodRescueMap.columncontrol_1544648799;
  let container;
  await act(async () => {
    const result = render(<ColumnControl_1544648799 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
