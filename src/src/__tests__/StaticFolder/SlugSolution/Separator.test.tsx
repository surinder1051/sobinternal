
import React from "react";
import { render, screen } from "@testing-library/react";
import Septaror from "@/templates/slugSolution/_components/Separator";

jest.mock("@dxp-feed/ui/Separator", () => ({
  Separator: (props: any) => <hr data-testid="separator" {...props} />,
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div data-testid="box" {...props}>{children}</div>,
}));

describe("Septaror Component", () => {
  it("renders Box wrapper correctly", () => {
    render(<Septaror />);
    const box = screen.getByTestId("box");

    expect(box).toBeInTheDocument();
    expect(box).toHaveClass("mx-auto px-6 2md:px-12 max-w-[1536px] w-full");
  });

  it("renders Separator inside Box", () => {
    render(<Septaror />);
    const separator = screen.getByTestId("separator");

    expect(separator).toBeInTheDocument();
    expect(separator).toHaveClass("bg-grey350 my-3  lg:my-6");
  });
});
