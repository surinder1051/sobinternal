/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import Column from "@/templates/slugSolution/_components/Column";

jest.mock("@/templates/slugSolution/_components/PageWrapper", () => ({
  __esModule: true,
  default: ({ layout, props, componentMap }: any) => (
    <div>
      <p>Mocked PageWrapper</p>
      <p>Layout: {JSON.stringify(layout)}</p>
      <p>Props: {JSON.stringify(props)}</p>
      <p>Component map keys: {Object.keys(componentMap).join(", ")}</p>
    </div>
  ),
}));

jest.mock("@/templates/slugSolution/_components/slugMap", () => ({
  getComponentBySlug: {
    "test-component": () => <div>Test Component</div>,
  },
}));

describe("Column", () => {
  it("renders PageWrapper with correct props", () => {
    const mockProps = {
      ":itemsOrder": ["test-component"],
      ":items": {
        "test-component": {
          title: "Test Title",
        },
      },
    };

    render(<Column props={mockProps} />);

    expect(screen.getByText("Mocked PageWrapper")).toBeInTheDocument();
    expect(screen.getByText(/Layout:/)).toHaveTextContent(
      JSON.stringify(mockProps[":itemsOrder"])
    );
    expect(screen.getByText(/Props:/)).toHaveTextContent(
      JSON.stringify(mockProps[":items"])
    );
    expect(screen.getByText(/Component map keys:/)).toHaveTextContent(
      "test-component"
    );
  });
});
