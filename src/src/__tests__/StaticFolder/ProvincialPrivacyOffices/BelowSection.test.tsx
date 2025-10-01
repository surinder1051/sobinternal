/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import BelowSection from "@/templates/provincialPrivacyOffices/_component/BelowSection";

describe("InfoSection Component", () => {
  const mockProps = {
    ":items": {
      "column-1": {
        ":items": {
          text: { text: "<p>Column 1 content</p>" },
        },
      },
      "column-2": {
        ":items": {
          text_copy: { text: "<p>Column 2 content</p>" },
        },
      },
      "column-3": {
        ":items": {
          text_copy_copy: { text: "<p>Column 3 content</p>" },
        },
      },
    },
  };

  it("should render all three columns when data is provided", () => {
    render(<BelowSection props={mockProps} />);

    expect(screen.getByText("Column 1 content")).toBeInTheDocument();
    expect(screen.getByText("Column 2 content")).toBeInTheDocument();
    expect(screen.getByText("Column 3 content")).toBeInTheDocument();
  });

  it("should render only available columns if some columns are missing", () => {
    const partialProps = {
      ":items": {
        "column-1": {
          ":items": {
            text: { text: "<p>Only Column 1</p>" },
          },
        },
        // No column-2 or column-3
      },
    };

    render(<BelowSection props={partialProps} />);

    expect(screen.getByText("Only Column 1")).toBeInTheDocument();
    expect(screen.queryByText("Column 2 content")).not.toBeInTheDocument();
    expect(screen.queryByText("Column 3 content")).not.toBeInTheDocument();
  });

  it("should render nothing inside the grid if no props are provided", () => {
    const { container } = render(<BelowSection props={{}} />);

    // The grid Box exists but should have no children
    const grid = container.querySelector(".grid");
    expect(grid?.childElementCount).toBe(0);
  });

  it("should safely render dangerouslySetInnerHTML content", () => {
    const htmlProps = {
      ":items": {
        "column-1": {
          ":items": {
            text: { text: "<p><a href='#'>Link in Column 1</a></p>" },
          },
        },
      },
    };

    render(<BelowSection props={htmlProps} />);

    expect(screen.getByText("Link in Column 1")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /link in column 1/i });
    expect(link).toHaveAttribute("href", "#");
  });
});
