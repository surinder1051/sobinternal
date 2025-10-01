import FoodHeroMap from "@/templates/foodhero/_components/ComponentMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

describe("FoodHeroMap dynamic components", () => {
  const componentKeys = ["banner", "columncontrol", "foodheroapp", "iconcards"];

  componentKeys.forEach((key) => {
    test(`renders FoodHeroMap component "${key}" without warning`, async () => {
      const DynamicComponent = FoodHeroMap[key];
      let container;

      await act(async () => {
        const result = render(<DynamicComponent />);
        container = result.container;
      });

      // expect(container).toMatchSnapshot();
    });
  });
});
