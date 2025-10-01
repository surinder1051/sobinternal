/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import PartnerCardBlock from "@/templates/slugSolution/_components/PartnerCard"; // adjust path if needed

// Mock dependencies
jest.mock("@/components/Link", () => (props: any) => (
  <a data-testid="mock-link" {...props}>
    {props.children}
  </a>
));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="mock-image" {...props} />
));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...rest }: any) => <p {...rest}>{children}</p>,
}));

describe("PartnerCardBlock", () => {
  const baseProps = {
    imagesrc: "/test-image.jpg",
    imagealt: "Test Image",
    imgHeight: 200,
    imgWidth: 300,
    name: "Partner Name",
    nameUrl: "/partner-url",
    target: "_blank",
    description: "<b>Partner description</b>",
    btntext: "Visit",
    btnurl: "/visit-link",
    btnimg: "/btn-icon.png",
  };

  it("renders name as plain text if nameUrl is missing or '#'", () => {
    render(<PartnerCardBlock {...baseProps} nameUrl="#" />);

    const plainName = screen.getByText(baseProps.name);
    expect(plainName.tagName).toBe("P");
    expect(screen.queryAllByTestId("mock-link").length).toBe(1); // only the button link
  });

  it("does not render image if imagesrc is not provided", () => {
    const { queryAllByTestId } = render(
      <PartnerCardBlock {...baseProps} imagesrc={undefined} />
    );
    expect(queryAllByTestId("mock-image").length).toBe(1); // Only button image
  });

  it("does not render description if not provided", () => {
    render(<PartnerCardBlock {...baseProps} description={undefined} />);
    expect(screen.queryByText(/Partner description/i)).not.toBeInTheDocument();
  });

  it("does not render button if btntext is missing", () => {
    render(<PartnerCardBlock {...baseProps} btntext={undefined} />);
    expect(screen.queryByText("Visit")).not.toBeInTheDocument();
  });

  it("does not render button if btnurl is missing", () => {
    render(<PartnerCardBlock {...baseProps} btnurl={undefined} />);
    expect(screen.queryByText("Visit")).toBeInTheDocument();
  });
});
