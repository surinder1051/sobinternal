import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import DownloadApp from "@/templates/foodhero/_components/DownloadApp";
import { AemHost } from "@/utils/constant";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

// Type for props
interface DownloadAppProps {
  title?: string;
  description?: string;
  qrimage?: string;
  qrimagealt?: string;
  appleimage?: string;
  appleimagealt?: string;
  appstorelink?: string;
  appletarget?: string;
  applelarialabel?: string;
  googleimage?: string;
  googleimagealt?: string;
  googleplaylink?: string;
  googleplaytarget?: string;
  googleplayarialabel?: string;
  downloadMessage?: string;
  [key: string]: any;
}

// Mock ImageWrapper
jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: { src: string; alt?: string }) => (
    <img src={src} alt={alt} data-testid="mocked-image" />
  ),
}));

// Mock Link

jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ href, children, ...rest }: any) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
describe("DownloadApp Component", () => {
  const props: DownloadAppProps = {
    title: "Get $5 off your first order when you download the FoodHero app.*",
    description:
      '<p>Plus, receive additional $5 OFF for each friend you refer.**</p>\r\n<p>Terms and conditions apply. <a href="https://www.safeway.ca/foodhero-rules/">Click here for more details.</a></p>\r\n',
    qrimage: "/content/dam/empire/sobeys/assets/foodhero/foodrescue-app-qr.png",
    qrimagealt: "Download the app today.",
    appleimage: "/content/dam/empire/sobeys/assets/logo/apple.svg",
    appleimagealt: "App Store",
    appstorelink:
      "https://apps.apple.com/ca/app/foodhero-fight-food-waste/id1438530120",
    appletarget: "_blank",
    applelarialabel: "Safeway app store",
    googleimage: "/content/dam/empire/sobeys/assets/logo/googleplay.svg",
    googleimagealt: "Google Play",
    googleplaylink:
      "https://play.google.com/store/apps/details?id=com.foodhero.app",
    googleplaytarget: "_blank",
    googleplayarialabel: "Safeway play store",
    downloadMessage: "Download the app today.",
    ":type": "empire-shared/components/foodheroapp",
  };
  it("renders the HTML in description correctly", () => {
    render(<DownloadApp props={props} />);
    expect(
      screen.getByText(
        "Plus, receive additional $5 OFF for each friend you refer.**"
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Click here for more details." })
    ).toHaveAttribute("href", "https://www.safeway.ca/foodhero-rules/");
  });
  it("renders title and download message", () => {
    render(<DownloadApp props={props} />);

    expect(
      screen.getByText(
        "Get $5 off your first order when you download the FoodHero app.*"
      )
    ).toBeInTheDocument();

    expect(screen.getByText("Download the app today.")).toBeInTheDocument();
  });

  it("renders QR image and store buttons", () => {
    render(<DownloadApp props={props} />);

    const images = screen.getAllByTestId("mocked-image");

    expect(images[0]).toHaveAttribute("src", (AemHost ?? "") + props.qrimage);
    expect(images[0]).toHaveAttribute("alt", props.qrimagealt);
    expect(images[1]).toHaveAttribute(
      "src",
      (AemHost ?? "") + props.appleimage
    );
    expect(images[1]).toHaveAttribute("alt", props.appleimagealt);
    expect(images[2]).toHaveAttribute(
      "src",
      (AemHost ?? "") + props.googleimage
    );
    expect(images[2]).toHaveAttribute("alt", props.googleimagealt);
  });

  it("renders app store and play store links correctly", () => {
    render(<DownloadApp props={props} />);

    expect(
      screen.getByRole("link", { name: "Safeway app store" })
    ).toHaveAttribute("href", props.appstorelink);
    expect(
      screen.getByRole("link", { name: "Safeway play store" })
    ).toHaveAttribute("href", props.googleplaylink);
  });

  it("renders Learn More button", () => {
    render(<DownloadApp props={props} />);
    expect(
      screen.getByRole("button", { name: "Learn More" })
    ).toBeInTheDocument();
  });
  it("handles missing optional props gracefully", () => {
    const incompleteProps = {
      title: "Test Title",
      description: "<p>Test</p>",
      // no qrimagealt, appstorelink, etc.
    };
    render(<DownloadApp props={incompleteProps} />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });
  it("returns null when no props are passed", () => {
    const { container } = render(<DownloadApp />);
    expect(container.firstChild).toBeNull();
  });
});
