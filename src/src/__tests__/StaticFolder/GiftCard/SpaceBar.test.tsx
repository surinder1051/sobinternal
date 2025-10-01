import { render } from "@testing-library/react";
import SpaceBarGiftCardBreeze from "@/templates/giftCardBreeze/_components/Spacebar";
import SeparatorGift from "@/templates/giftCard/_components/Seprator";
import "@testing-library/jest-dom";

describe("SeparatorCustom Component", () => {
  it("renders a separator inside the SiteContainer", () => {
    render(<SeparatorGift />);
    render(<SpaceBarGiftCardBreeze />);
  });
});
