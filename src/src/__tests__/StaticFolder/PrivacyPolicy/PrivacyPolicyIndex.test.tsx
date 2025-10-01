import { render, screen } from "@testing-library/react";
import PrivacyPolicy from "@/templates/privacyPolicy";

jest.mock("@/components/AEMBreadcrumb", () => () => (
  <div data-testid="breadcrumb">Breadcrumb</div>
));

describe("PrivacyPolicy Component", () => {
  const mockItems = {
    section1: {
      id: "section1",
      text: "<p>This is section 1</p>",
    },
    section2: {
      id: "section2",
      text: "<h2>Section 2</h2><p>More content</p>",
    },
  };

  const mockItemsOrder = ["section1", "section2"];

  const mockPrivacyLayout = { title: "Privacy Policy" };

  it("renders breadcrumb and content sections", () => {
    render(
      <PrivacyPolicy
        Items={mockItems}
        ItemsOrder={mockItemsOrder}
        PrivacyLayout={mockPrivacyLayout}
      />
    );

    expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    expect(screen.getByText("This is section 1")).toBeInTheDocument();
    expect(screen.getByText("Section 2")).toBeInTheDocument();
    expect(screen.getByText("More content")).toBeInTheDocument();
  });

  it("skips rendering sections with missing text", () => {
    const items = {
      section1: { id: "section1", text: null },
    };
    const order = ["section1"];

    render(
      <PrivacyPolicy
        Items={items}
        ItemsOrder={order}
        PrivacyLayout={mockPrivacyLayout}
      />
    );

    expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    expect(screen.queryByText(/section/i)).not.toBeInTheDocument();
  });

  it("handles empty ItemsOrder", () => {
    render(
      <PrivacyPolicy
        Items={{}}
        ItemsOrder={[]}
        PrivacyLayout={mockPrivacyLayout}
      />
    );

    expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    expect(screen.queryByText(/section/i)).not.toBeInTheDocument();
  });

  it("handles missing props gracefully", () => {
    render(
      <PrivacyPolicy Items={null} ItemsOrder={null} PrivacyLayout={null} />
    );

    expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    expect(screen.queryByText(/section/i)).not.toBeInTheDocument();
  });
});
