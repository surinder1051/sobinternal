/**
 * @jest-environment jsdom
 */
import React from "react";
import { render } from "@testing-library/react";
import InfoSection from "@/templates/provincialPrivacyOffices/_component/InfoSection";

describe("InfoSection Component", () => {
  const mockProps = {
    ":items": {
      "column-1": {
        ":items": {
          text: { text: "<p>Column 1 Content</p>" },
        },
      },
      "column-2": {
        ":items": {
          text_copy: { text: "<p>Column 2 Content</p>" },
        },
      },
      "column-3": {
        ":items": {
          text_copy_copy: { text: "<p>Column 3 Content</p>" },
        },
      },
    },
  };

  it("should render all three columns when props are provided", () => {
    const { container } = render(<InfoSection props={mockProps} />);
    expect(container.innerHTML).toContain("Column 1 Content");
    expect(container.innerHTML).toContain("Column 2 Content");
    expect(container.innerHTML).toContain("Column 3 Content");
  });

  it("should render nothing inside the grid if no props are provided", () => {
    const { container } = render(<InfoSection props={{}} />);

    const grid = container.querySelector(".grid");
    expect(grid?.childElementCount).toBe(0);
  });

  it("should safely render dangerouslySetInnerHTML content when only some columns are provided", () => {
    const partialProps = {
      ":items": {
        "column-1": {
          ":items": {
            text: { text: "<p>Only Column 1</p>" },
          },
        },
      },
    };

    const { container } = render(<InfoSection props={partialProps} />);
    expect(container.innerHTML).toContain("Only Column 1");
    expect(container.innerHTML).not.toContain("Column 2 Content");
    expect(container.innerHTML).not.toContain("Column 3 Content");
  });
});
