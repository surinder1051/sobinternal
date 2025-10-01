import { render, RenderOptions } from "@testing-library/react";
import { Provider } from "react-redux";
import { ReactElement } from "react";
import store from "@/utils/redux/store";

interface RenderWithStoreOptions extends Omit<RenderOptions, "queries"> {
  storeOverride?: typeof store;
}

export const renderWithStore = (
  ui: ReactElement,
  { storeOverride = store, ...renderOptions }: RenderWithStoreOptions = {}
) => {
  return render(<Provider store={storeOverride}>{ui}</Provider>, renderOptions);
};
