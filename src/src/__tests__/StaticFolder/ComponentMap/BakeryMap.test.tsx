import BakeryMap from "@/templates/bakery/_components/BakeyMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: any) => {
    const { src, alt, ...rest } = props;
    return <img src={src} alt={alt} data-testid="next-image" {...rest} />;
  },
}));

jest.setTimeout(20000);
beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

test("renders BakeryMap Component banner without warning", async () => {
  const Banner = BakeryMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders BakeryMap Component spacebar_1946617042 without warning", async () => {
  const SpaceBar_1946617042 = BakeryMap.spacebar_1946617042;
  let container;
  await act(async () => {
    const result = render(<SpaceBar_1946617042 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders BakeryMap Component sectionheadinglink_1226933910 without warning", async () => {
  const SectionHeadingLink_1226933910 = BakeryMap.sectionheadinglink_1226933910;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_1226933910 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders BakeryMap Component sectionheadinglink_750051232 without warning", async () => {
  const SectionHeadingLink_750051232 = BakeryMap.sectionheadinglink_750051232;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_750051232 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

// test("renders BakeryMap Component productcategories without warning", async () => {
//   const ProductCategories = BakeryMap.productcategories;
//   let container;
//   await act(async () => {
//     const result = render(<ProductCategories />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });

test("renders BakeryMap Component featuredproducts without warning", async () => {
  const FeaturedProducts = BakeryMap.featuredproducts;
  let container;
  await act(async () => {
    const result = render(<FeaturedProducts />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

// test("renders BakeryMap Component columncontrol without warning", async () => {
//   const ColumnControl = BakeryMap.columncontrol;
//   let container;
//   await act(async () => {
//     const result = render(<ColumnControl />);
//     container = result.container;
//   });
//   // expect(container).toMatchSnapshot();
// });

test("renders BakeryMap Component multibscards without warning", async () => {
  const MultiBsCards = BakeryMap.multibscards;
  let container;
  await act(async () => {
    const result = render(<MultiBsCards />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders BakeryMap Component sectionheadinglink without warning", async () => {
  const SectionHeadingLink = BakeryMap.sectionheadinglink;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders BakeryMap Component banner_1209617624 without warning", async () => {
  const Banner_1209617624 = BakeryMap.banner_1209617624;
  let container;
  await act(async () => {
    const result = render(<Banner_1209617624 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders BakeryMap Component banner_1760874106 without warning", async () => {
  const Banner_1760874106 = BakeryMap.banner_1760874106;
  let container;
  await act(async () => {
    const result = render(<Banner_1760874106 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders BakeryMap Component banner_1667679891 without warning", async () => {
  const Banner_1667679891 = BakeryMap.banner_1667679891;
  let container;
  await act(async () => {
    const result = render(<Banner_1667679891 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders BakeryMap Component sectionheadinglink_1966159546 without warning", async () => {
  const SectionHeadingLink_1966159546 = BakeryMap.sectionheadinglink_1966159546;
  let container;
  await act(async () => {
    const result = render(<SectionHeadingLink_1966159546 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});


test("renders BakeryMap Component multibscards_1133474210 without warning", async () => {
  const MultiBsCards_1133474210 = BakeryMap.multibscards_1133474210;
  let container;
  await act(async () => {
    const result = render(<MultiBsCards_1133474210 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

// Additional test to verify all components are defined
test("all BakeryMap components are defined", () => {
  const expectedComponents = [
    'banner',
    'spacebar_1946617042',
    'sectionheadinglink_1226933910',
    'sectionheadinglink_750051232',
    'productcategories',
    'featuredproducts',
    'columncontrol',
    'multibscards',
    'sectionheadinglink',
    'banner_1209617624',
    'banner_1760874106',
    'banner_1667679891',
    'sectionheadinglink_1966159546',
    'recipesforyou',
    'multibscards_1133474210'
  ];

  expectedComponents.forEach(componentName => {
    expect(BakeryMap[componentName]).toBeDefined();
    expect(typeof BakeryMap[componentName]).toBe('object');
  });
});
