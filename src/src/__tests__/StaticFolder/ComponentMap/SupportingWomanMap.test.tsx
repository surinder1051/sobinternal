import SupportingWomanMap from "@/templates/supporting/_components/SupportingWomanMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

test("renders Supporting Women Owned Component banner without warning", async () => {
  const Banner = SupportingWomanMap.banner;
  let container;
  await act(async () => {
    const result = render(<Banner />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Supporting Women Owned Component accordion without warning", async () => {
  const Accordion = SupportingWomanMap.accordion;
  let container;
  await act(async () => {
    const result = render(<Accordion />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
