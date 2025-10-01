/**
 * @jest-environment jsdom
 */
import React from "react";
import { render } from "@testing-library/react";
import Septaror from "@/templates/provincialPrivacyOffices/_component/Separator";

describe("Septaror Component", () => {
  it("should render the Separator inside the container", () => {
    render(<Septaror />);
  });
});
