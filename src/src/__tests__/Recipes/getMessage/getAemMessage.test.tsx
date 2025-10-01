// Adjust path as needed
import {
  fetchAemContent,
  fetchAemData,
  fetchAemMessages,
} from "@/services/aem";
import getMessage, {
  aemHomeRecipes,
  aemProduct,
} from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import { AEM_DATA_PATH, AEM_LAYOUT_PATH, PAGE_SECTION } from "@/utils/constant";
import aemFeaturedRecipes from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage"
// Mock the imported functions
jest.mock("@/services/aem", () => ({
  fetchAemData: jest.fn(),
  fetchAemMessages: jest.fn(),
  fetchAemContent: jest.fn(),
}));

describe("AEM Fetch API", () => {
  const mockAemData = { data: "aemData" };
  const mockMessages = { success: "Success!", error: "Something went wrong" };
  const mockAemDetail = { title: "Recipe Detail" };
  const mockMealPlanData = { title: "Meal Plan Page" };
  const mockMealPlanPopup = { title: "Meal Plan Popup" };
  const mockHomeRecipes = [{ id: 1, name: "Home Recipe" }];
  const mockFeaturedRecipes = [{ id: 2, name: "Featured Recipe" }];
  const mockProductContent = { disclaimer: "Product disclaimer" };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("getMessage returns all fulfilled data", async () => {
    (fetchAemData as jest.Mock).mockImplementation((path) => {
      switch (path) {
        case AEM_DATA_PATH.RECIPE_POPUP_MODEL_LIST_PATH:
          return Promise.resolve(mockAemData);
        case AEM_DATA_PATH.RECIPE_DETAILS_PATH:
          return Promise.resolve(mockAemDetail);
        case AEM_DATA_PATH.AEM_MEAL_PLAN_PAGE_PATH:
          return Promise.resolve(mockMealPlanData);
        case AEM_DATA_PATH.AEM_MEAL_PLAN_POPUP_PATH:
          return Promise.resolve(mockMealPlanPopup);
        default:
          return Promise.resolve(null);
      }
    });
    (fetchAemMessages as jest.Mock).mockResolvedValue(mockMessages);

    const result = await getMessage();

    expect(result).toEqual({
      aemData: mockAemData,
      successAndErrorMessages: mockMessages,
      aemDetail: mockAemDetail,
      aemMealPlanData: mockMealPlanData,
      aemMealPlanPopupData: mockMealPlanPopup,
    });
  });

  test("getMessage handles all rejected promises gracefully", async () => {
    (fetchAemData as jest.Mock).mockRejectedValue(new Error("Failure"));
    (fetchAemMessages as jest.Mock).mockRejectedValue(new Error("Failure"));

    const result = await getMessage();

    expect(result).toEqual({
      aemData: null,
      successAndErrorMessages: null,
      aemDetail: null,
      aemMealPlanData: null,
      aemMealPlanPopupData: null,
    });
  });

  test("aemHomeRecipes fetches home recipes", async () => {
    (fetchAemData as jest.Mock).mockResolvedValue(mockHomeRecipes);
    const data = await aemHomeRecipes();
    expect(fetchAemData).toHaveBeenCalledWith(
      AEM_DATA_PATH.AEM_HOME_PAGE_PATH,
      PAGE_SECTION.RECIPE_FOR_YOU
    );
    expect(data).toBe(mockHomeRecipes);
  });

  // test("aemFeaturedRecipes fetches featured recipes", async () => {
  //   (fetchAemData as jest.Mock).mockResolvedValue(mockFeaturedRecipes);
  //   const data = await aemFeaturedRecipes();
  //   expect(fetchAemData).toHaveBeenCalledWith(
  //     AEM_LAYOUT_PATH.RECIPE_AEM_DATA,
  //     PAGE_SECTION.RECIPE_AEM_DATA
  //   );
  //   expect(data).toBe(mockFeaturedRecipes);
  // });

  test("aemProduct fetches product content", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValue(mockProductContent);
    const data = await aemProduct();
    expect(fetchAemContent).toHaveBeenCalledWith(
      AEM_LAYOUT_PATH.PRODUCT_LISTING
    );
    expect(data).toBe(mockProductContent);
  });
});
