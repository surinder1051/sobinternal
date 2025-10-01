import { render, screen } from "@testing-library/react";
import CommunityActionFund from "@/templates/communityActionFund/_components/Banner";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});
jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(() => "/mocked-responsive-image.jpg"),
}));

describe("Community Action Fund Banner", () => {
  const mockProps = {
    layout: "rightimage",
    bannerwidth: "fullBanner",
    title: "Community Action Fund",
    image:
      "/content/dam/empire/safeway/assets/communication-action-fund/communityactionfund.jpg",
    tabletimage:
      "/content/dam/empire/safeway/assets/communication-action-fund/community_action-fund.jpg",
    mobileimage:
      "/content/dam/empire/safeway/assets/communication-action-fund/community-action_fund.jpg",
    imagealt: "Community Action Fund",
  };

  it("renders the title and responsive image correctly", () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    render(<CommunityActionFund props={mockProps} />);

    expect(
      screen.getByRole("heading", { name: "Community Action Fund" })
    ).toBeInTheDocument();
  });

  it("does not render if image is not defined", () => {
    const incompleteProps = {
      props: {
        ...mockProps,
        image: "",
        mobileimage: "",
        tabletimage: "",
      },
    };

    const { container } = render(
      <CommunityActionFund props={incompleteProps} />
    );
    expect(container.querySelector("img")).not.toBeInTheDocument();
  });

  it("renders default alt text when imagealt is missing or empty", () => {
    const noAltProps = {
      ...mockProps,
      imagealt: "",
    };

    render(<CommunityActionFund props={noAltProps} />);
    const images = screen.getAllByAltText("Community Action Fund");
    expect(images.length).toBeGreaterThan(0);
  });
});
