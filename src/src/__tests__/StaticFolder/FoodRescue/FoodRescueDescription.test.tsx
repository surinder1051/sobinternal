import React from "react";
import { render, screen } from "@testing-library/react";
import FoodRescueDes from "@/templates/foodrescue/_components/FoodRescueDescription";

const mockData = {
  text: `<h1>Adding the 4th &quot;R&quot;</h1>
         <p><b>We’ve heard of reduce, reuse, and recycle. While they’re all key in our quest towards a greener future, there’s another way we can make a difference across Canada.</b></p>
         <p>And that difference is <b>rescue</b>.</p>
         <p>We're here to help with tips and tricks for reducing food waste.</p>`,
};

describe("FoodRescueDes Component", () => {
  test("renders content from props.text correctly", () => {
    render(<FoodRescueDes props={mockData} />);

    expect(
      screen.getByRole("heading", { name: /adding the 4th "r"/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/We’ve heard of reduce, reuse, and recycle/i)
    ).toBeInTheDocument();

    expect(screen.getByText(/rescue/i)).toBeInTheDocument();
  });

  test("renders nothing if props.text is missing", () => {
    const { container } = render(<FoodRescueDes props={{}} />);
    expect(container.innerHTML).not.toContain("<h1>");
  });
});
