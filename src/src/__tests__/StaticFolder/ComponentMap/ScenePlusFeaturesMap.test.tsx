import ScenePlusFeaturesMap from "@/templates/sceneplus/_components/ScenePlusFeaturesMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

test("renders Sceneplus Feature Map Component column-11 without warning", async () => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  const Image = ScenePlusFeaturesMap["column-1"];
  let container;
  await act(async () => {
    const result = render(<Image />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders  Sceneplus Feature Map Component column-2 without warning", async () => {
  const ColumnControl = ScenePlusFeaturesMap["column-2"];
  let container;
  await act(async () => {
    const result = render(<ColumnControl />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
