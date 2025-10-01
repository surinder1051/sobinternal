import GiftCardMap from "@/templates/giftCard/_components/GiftcardMap";
import GiftCardBreezeMap from "@/templates/giftCardBreeze/_components/GiftCardBreezeMap";
import BulkGiftCardMap from "@/templates/giftCardBulk/_components/BulkGiftCardMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

test("renders GiftCardMap Component banner without warning", async () => {
  const Banner = GiftCardMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders GiftCardMap Component logoimages without warning", async () => {
  const LogoImages = GiftCardMap.logoimages;
  let container;
  await act(async () => {
    const result = render(<LogoImages />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders GiftCardMap Component columncontrol without warning", async () => {
  const ColumnControl = GiftCardMap.columncontrol;
  let container;
  await act(async () => {
    const result = render(<ColumnControl />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders GiftCardMap Component columncontrol_copy without warning", async () => {
  const ColumnControl_Copy = GiftCardMap.columncontrol_copy;
  let container;
  await act(async () => {
    const result = render(<ColumnControl_Copy />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders GiftCardMap Component text without warning", async () => {
  const Text = GiftCardMap.text;
  let container;
  await act(async () => {
    const result = render(<Text />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});



test("renders GiftCardBreezeMap Component banner without warning", async () => {
  const Banner = GiftCardBreezeMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders GiftCardBreezeMap Component logoimages without warning", async () => {
  const LogoImages = GiftCardBreezeMap.logoimages;
  let container;
  await act(async () => {
    const result = render(<LogoImages />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders GiftCardBreezeMap Component columncontrol without warning", async () => {
  const ColumnControl = GiftCardBreezeMap.columncontrol;
  let container;
  await act(async () => {
    const result = render(<ColumnControl />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders GiftCardBreezeMap Component sectionheadinglink without warning", async () => {
  const SectionHeadingLink = GiftCardBreezeMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders GiftCardBreezeMap Component text without warning", async () => {
  const Text = GiftCardBreezeMap.text;
  let container;
  await act(async () => {
    const result = render(<Text />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
// test("renders GiftCardBreezeMap Component text_copy without warning", async () => {
//   const Text_Copy = GiftCardBreezeMap.text_copy;
//   let container;
//   await act(async () => {
//     const result = render(<Text_Copy />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });
// test("renders GiftCardBreezeMap Component spacebar_copy without warning", async () => {
//   const Spacebar_Copy = GiftCardBreezeMap.spacebar_copy;
//   let container;
//   await act(async () => {
//     const result = render(<Spacebar_Copy />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });
// test("renders GiftCardBreezeMap Component spacebar_1798589319 without warning", async () => {
//   const SpaceBar_1798589319 = GiftCardBreezeMap.spacebar_1798589319;
//   let container;
//   await act(async () => {
//     const result = render(<SpaceBar_1798589319 />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });
// test("renders GiftCardBreezeMap Component separator without warning", async () => {
//   const Separator = GiftCardBreezeMap.separator;
//   let container;
//   await act(async () => {
//     const result = render(<Separator />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });
// test("renders GiftCardBreezeMap Component separator_copy without warning", async () => {
//   const Separator_Copy = GiftCardBreezeMap.separator_copy;
//   let container;
//   await act(async () => {
//     const result = render(<Separator_Copy />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });

test("renders BulkGiftCardMap Component banner without warning", async () => {
  const Banner = BulkGiftCardMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders BulkGiftCardMap Component logoimages without warning", async () => {
  const LogoImages = BulkGiftCardMap.logoimages;
  let container;
  await act(async () => {
    const result = render(<LogoImages />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders BulkGiftCardMap Component multibscards without warning", async () => {
  const MultiBscards = BulkGiftCardMap.multibscards;
  let container;
  await act(async () => {
    const result = render(<MultiBscards />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders BulkGiftCardMap Component sectionheadinglink_c without warning", async () => {
  const SectionHeadingLink = BulkGiftCardMap.sectionheadinglink_c;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders BulkGiftCardMap Component text without warning", async () => {
  const Text_193715355 = BulkGiftCardMap.text_193715355;
  let container;
  await act(async () => {
    const result = render(<Text_193715355 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders BulkGiftCardMap Component columncontrol_copy_c without warning", async () => {
  const ColumnControl_Copy_C = BulkGiftCardMap.columncontrol_copy_c;
  let container;
  await act(async () => {
    const result = render(<ColumnControl_Copy_C />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders BulkGiftCardMap Component columncontrol_1069526286 without warning", async () => {
  const ColumnControl_1069526286 = BulkGiftCardMap.columncontrol_1069526286;
  let container;
  await act(async () => {
    const result = render(<ColumnControl_1069526286 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders BulkGiftCardMap Component text without warning", async () => {
  const Text = BulkGiftCardMap.text;
  let container;
  await act(async () => {
    const result = render(<Text />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

// const componentKeys = [
//   "spacebar_1070324378",
//   "spacebar",
//   "spacebar_1516842605",
//   "spacebar_1020711084",
//   "separator",
// ];
// componentKeys.forEach((key) => {
//   test(`renders Summer Map component "${key}" without warning`, async () => {
//     const DynamicComponent = BulkGiftCardMap[key];
//     let container;

//     await act(async () => {
//       const result = render(<DynamicComponent />);
//       container = result.container;
//     });

//     // expect(container).toMatchSnapshot();
//   });
// });
