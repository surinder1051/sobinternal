import ProvincialPrivacyMap from "@/templates/provincialPrivacyOffices/_component/ProvincialPrivacyMap";
import { render } from "@testing-library/react";
import { act } from "react-dom/test-utils";

test("renders ProvincialPrivacyMap Component text without warning", async () => {
  const Text = ProvincialPrivacyMap.text;
  let container;
  await act(async () => {
    const result = render(<Text />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders ProvincialPrivacyMap Component separator without warning", async () => {
  const Separator = ProvincialPrivacyMap.separator;
  let container;
  await act(async () => {
    const result = render(<Separator />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders ProvincialPrivacyMap Component text_180628180 without warning", async () => {
  const Text_180628180 = ProvincialPrivacyMap.text_180628180;
  let container;
  await act(async () => {
    const result = render(<Text_180628180 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders ProvincialPrivacyMap Component columncontrol_copy without warning", async () => {
  const Columncontrol_Copy = ProvincialPrivacyMap.columncontrol_copy;
  let container;
  await act(async () => {
    const result = render(<Columncontrol_Copy />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});

test("renders ProvincialPrivacyMap Component text_662319498 without warning", async () => {
  const Text_662319498 = ProvincialPrivacyMap.text_662319498;
  let container;
  await act(async () => {
    const result = render(<Text_662319498 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders ProvincialPrivacyMap Component columncontrol_copy without warning", async () => {
  const Columncontrol_Copy_1219351095 =
    ProvincialPrivacyMap.columncontrol_copy_1219351095;
  let container;
  await act(async () => {
    const result = render(<Columncontrol_Copy_1219351095 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders ProvincialPrivacyMap Component columncontrol_copy without warning", async () => {
  const Columncontrol_Copy_892992893 =
    ProvincialPrivacyMap.columncontrol_copy_892992893;
  let container;
  await act(async () => {
    const result = render(<Columncontrol_Copy_892992893 />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
test("renders ProvincialPrivacyMap Component columncontrol_copy without warning", async () => {
  const Columncontrol = ProvincialPrivacyMap.columncontrol;
  let container;
  await act(async () => {
    const result = render(<Columncontrol />);
    container = result.container;
  });
  // expect(container).toMatchSnapshot();
});
