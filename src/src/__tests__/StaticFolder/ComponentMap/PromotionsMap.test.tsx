import PromotionMap from "@/templates/recipePromise/_component/PromiseMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

test("renders FaqMap Component faqaccordion without warning", async () => {
  const ColumnControl = PromotionMap.columncontrol_1024662460
  let container;
  await act(async () => {
    const result = render(<ColumnControl />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

 
 