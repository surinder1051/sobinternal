import React from "react";
import { render, screen } from "@testing-library/react";
import ContestsGrid from "@/templates/contests/_component/ContestsGrid";
import { AemHost } from "@/utils/constant";
import ContestsForm from "@/templates/contests/ContestSingle/_components/ContestForm";

// Mock Link and ImageWrapper if needed
jest.mock("@/components/ImageWrapper", () => (props: any) => {
  const { fill, ...rest } = props;
  return <img {...rest} />;
});

jest.mock("@/components/ImageWrapper", () => {
  return (props: any) => {
    const { fill, ...rest } = props;
    return <img {...rest} />;
  };
});

const mockContests = [
  {
    id: "",
    title: "Turn Up the Heat this Summer with Kraft Heinz!",
    description: "",
    image: "",
    rating: "",
    preparationTime: "",
    bannerText: "",
    postedDate: "",
    startDate: "2025-05-01",
    endDate: "2028-08-13",
    ctaTitle: "View Detail",
    ctaLink: "/kraft-heinz-bbq-contest",
    bannerImage:
      "/content/dam/empire/sobeys/assets/contests/Kraft-Heinz-contest.jpg",
    contestDate: "May 01 - August 13, 2028",
    pageSlug: "turn-up-the-heat-this-summer-with-kraft-heinz",
    isFeatured: null,
    _Path: null,
  },
];

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("React does not recognize the `passHref`")) return;
  });
});

describe("ContestsGrid component", () => {
   it("renders contest Form with button link url", () => {
    const mockContests = {
      buttonLink: { url: "https://example.com/contest-form" },
      text: "Contest Form",
    };
    render(<ContestsForm props={mockContests} />);

    const mockWithoutText = {
      buttonLink: { url: "https://example.com/contest-form" },
      text: null,
    };
    render(<ContestsForm props={mockWithoutText} />);
  });
  it("renders contest card with correct title, date, and button", () => {
    render(<ContestsGrid props={{ contestsList: mockContests }} />);

    // Title
    expect(
      screen.getByText("Turn Up the Heat this Summer with Kraft Heinz!")
    ).toBeInTheDocument();

    // Contest Date
    expect(screen.getByText("May 01 - August 13, 2028")).toBeInTheDocument();

    // Status Tag
    expect(screen.getByText("Open")).toBeInTheDocument();

    // CTA Button
    const viewDetailBtn = screen.getByRole("button", { name: "View Detail" });
    expect(viewDetailBtn).toBeInTheDocument();
    expect(viewDetailBtn).toBeEnabled();

    // Image (via mocked ImageWrapper)
    const image = screen.getByAltText("View Detail");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute(
      "src",
      `${AemHost}/content/dam/empire/sobeys/assets/contests/Kraft-Heinz-contest.jpg`
    );

    expect(image).toHaveAttribute(
      "src",
      `${AemHost}/content/dam/empire/sobeys/assets/contests/Kraft-Heinz-contest.jpg`
    );

    // Link
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/kraft-heinz-bbq-contest");
  });

  it("renders fallback message if no contests", () => {
    render(<ContestsGrid props={{ contestsList: [] }} />);
    expect(
      screen.getByText("No contests available at the moment.")
    ).toBeInTheDocument();
  });

  it("renders a closed contest with disabled CTA and no link navigation", () => {
    const closedContest = {
      ...mockContests[0],
      endDate: "2020-01-01", // Past date to simulate "Closed"
    };

    render(<ContestsGrid props={{ contestsList: [closedContest] }} />);

    // Status should be "Closed"
    expect(screen.getByText("Closed")).toBeInTheDocument();

    // CTA button should be disabled
    const button = screen.getByRole("button", { name: "View Detail" });
    expect(button).toBeDisabled();

    // Link should have href="#" due to closed status
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "#");

    // Empty <Box> element still renders
    expect(
      screen
        .getAllByRole("generic")
        .find((el) => el.className.includes("rounded-full"))
    ).toBeInTheDocument();
  });
});
