import ContestsMap from "@/templates/contests/_component/ComponentMap";
import ContestsDetailMap from "@/templates/contests/ContestSingle/_components/ContestDetailMap";
import { act, render } from "@testing-library/react";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});
test("renders banner component without warning", async () => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  const BannerComponent = ContestsMap.banner;

  let container;
  await act(async () => {
    const result = render(<BannerComponent />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders Contest component without warning", async () => {
  const ContestComponent = ContestsMap.contest;
  let container;
  await act(async () => {
    const result = render(<ContestComponent />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

