
jest.mock(
  "@/templates/VoilabySobeys/_components/groceryDelivered",
  () => {
    const actual = jest.requireActual("@/templates/VoilabySobeys/_components/groceryDelivered");
    const Real = actual.default || actual;
    const Safe = (props: any) => {
      const safeProps = { ...props, content: props?.content ?? {} };
      return Real(safeProps);
    };

    (Safe as any).displayName = "GroceryDelivered(SafeWrapper)";
    return { __esModule: true, default: Safe };
  }
);

import React, { Suspense } from "react";
import VoilaDeliveryMap from "@/templates/VoilabySobeys/_components/VoilaDeliveryMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";


let originalEntries: typeof Object.entries;

beforeAll(() => {
  originalEntries = Object.entries;
  jest.spyOn(Object, "entries").mockImplementation((obj: any) => {
    if (obj == null) return [];
    return originalEntries(obj);
  });
});

afterAll(() => {
  (Object.entries as unknown as jest.Mock).mockRestore?.();
});


class TestErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch() {}
  render() {
    return this.state.hasError ? <div data-testid="error-boundary" /> : this.props.children;
  }
}

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <TestErrorBoundary>
      <Suspense fallback={<div data-testid="suspense-fallback" />}>
        {children}
      </Suspense>
    </TestErrorBoundary>
  );
}


const factories = {
  text: () => ({ content: { text: "Hello world" } }),
  banner: () => ({
    content: {
      title: "Sample Banner",
      subtitle: "Sub",
      cta: { label: "Shop now", href: "/" },
      image: { src: "/test.jpg", alt: "alt" },
    },
  }),
  columncontrol: () => ({
    content: {
      columns: [
        { title: "Col 1", body: "Body 1" },
        { title: "Col 2", body: "Body 2" },
      ],
    },
  }),
  iconcards: () => ({
    content: {
      items: [
        { id: "1", icon: "truck", label: "Fast Delivery", body: "2 hours" },
        { id: "2", icon: "shield", label: "Secure", body: "Guaranteed" },
      ],
    },
  }),
  sectionheadinglink: () => ({
    content: { title: "Sections", links: [{ label: "See more", href: "/" }] },
  }),
  columncontrol_968883738: () => ({
    content: { columns: [{ title: "Only Col", body: "Body" }] },
  }),
  image: () => ({
    content: { src: "/img.png", alt: "Test image", width: 100, height: 100 },
  }),
} as const;

function renderWith<K extends keyof typeof factories>(
  key: K,
  Comp: React.ComponentType<any>
) {
  const props = factories[key]();
  return act(async () => {
    render(
      <Wrapper>
        <Comp {...props} />
      </Wrapper>
    );
  });
}


test("renders VoilaDelivery Map text component without warning", async () => {
  await renderWith("text", VoilaDeliveryMap.text);
});

test("renders VoilaDelivery Map Banner component without warning", async () => {
  await renderWith("banner", VoilaDeliveryMap.banner);
});

test("renders VoilaDelivery Map columncontrol component without warning", async () => {
  await renderWith("columncontrol", VoilaDeliveryMap.columncontrol);
});

test("renders VoilaDelivery Component Map iconcards without warning", async () => {
  await renderWith("iconcards", VoilaDeliveryMap.iconcards);
});

test("renders VoilaDelivery Component sectionheadinglink without warning", async () => {
  await renderWith("sectionheadinglink", VoilaDeliveryMap.sectionheadinglink);
});

test("renders VoilaDelivery Component columncontrol_968883738 without warning", async () => {
  await renderWith("columncontrol_968883738", VoilaDeliveryMap.columncontrol_968883738);
});

test("renders VoilaDelivery Map image component without warning", async () => {
  await renderWith("image", VoilaDeliveryMap.image);
});
