import React from "react";
import { render, screen } from "@testing-library/react";
import LocationsPage from "@/templates/rachellebery/_component/Locations";

// Mock SiteContainer and PageContainer
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div data-testid="site-container">{children}</div>
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: ({ componentMap, props, layout }: any) => (
    <div data-testid="page-container">
      {layout.map((columnKey: string) => {
        const Component = componentMap[columnKey];
        return <Component key={columnKey} props={props[columnKey]} />;
      })}
    </div>
  )
}));

describe("LocationsPage Component", () => {
  const mockProps = {
    ":itemsOrder": ["column-1", "column-2"],
    ":items": {
      "column-1": {
        ":itemsOrder": ["text_copy", "text_copy_154215536"],
        ":items": {
          text_copy: {
            text: `<h3>British Columbia</h3><ul><li><a href="#">Safeway Burquitlam | Coquitlam, BC</a></li></ul>`
          },
          text_copy_154215536: {
            text: `<h3>Ontario</h3><ul><li><a href="#">Safeway Thunder Bay | Thunder Bay, ON</a></li></ul>`
          }
        }
      },
      "column-2": {
        ":itemsOrder": ["text_copy"],
        ":items": {
          text_copy: {
            text: `<h3>Manitoba</h3><ul><li><a href="#">Safeway Crestview | Winnipeg, MB</a></li></ul>`
          }
        }
      }
    }
  };

  it("renders the LocationsPage with all columns and headings", () => {
    render(<LocationsPage props={mockProps} />);

    // Top-level container check
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();

    // Region headers
    expect(screen.getByText("British Columbia")).toBeInTheDocument();
    expect(screen.getByText("Ontario")).toBeInTheDocument();
    expect(screen.getByText("Manitoba")).toBeInTheDocument();

    // Location links
    expect(screen.getByText("Safeway Burquitlam | Coquitlam, BC")).toBeInTheDocument();
    expect(screen.getByText("Safeway Thunder Bay | Thunder Bay, ON")).toBeInTheDocument();
    expect(screen.getByText("Safeway Crestview | Winnipeg, MB")).toBeInTheDocument();
  });
});
