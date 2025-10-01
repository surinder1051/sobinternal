import { render, screen } from "@testing-library/react";
import FavoriteButton from "@/components/FavoriteButton";
import ImageWrapper from "@/components/ImageWrapper";
import RecipeForYouItem from "@/templates/home/_components/Content/RecipeForYouItem";
 
jest.mock("@/components/FavoriteButton", () => () => <button data-testid="favorite-button">Fav</button>);
jest.mock("@/components/ImageWrapper", () => ({ src, alt }: any) => <img src={src} alt={alt} data-testid="image-wrapper" />);
 
describe("RecipeForYouItem Component", () => {
 
  test("renders favorite buttons for each recipe", () => {
    render(<RecipeForYouItem />);
    const favoriteButtons = screen.getAllByTestId("favorite-button");
    expect(favoriteButtons).toHaveLength(4);
  });
 
  test("displays recipe ratings, time, and dollar icons", () => {
    render(<RecipeForYouItem />);
 
    // Check star ratings
    const starIcons = screen.getAllByAltText("Star icon");
    expect(starIcons).toHaveLength(4);
 
    // Check time icons
    const timeIcons = screen.getAllByAltText("Time icon");
    expect(timeIcons).toHaveLength(4);
    expect(screen.getAllByText("2 h")).toHaveLength(4);
 
    // Check dollar icons
    const dollarIcons = screen.getAllByAltText("Dollar icon");
    expect(dollarIcons).toHaveLength(4);
  });
});
 
 