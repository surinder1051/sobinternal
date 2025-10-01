import { getMealPlanRecipesAction } from "@/utils/redux/mealPlan/mealPlanSlice/actions";
import {
  fetchAndUpdateMealData,
  setAllMealPlanDataFunc,
  fetchDataFromAlgolia,
  fetchMealPlanDataFun,
  groupMealsByDateAndType,
  getMealCategoryName,
} from "../../templates/mealPlan/commonFunctions/mealPlanUtils";
import { fetchDataFromAlgoliaById } from "@/services/algolia";

// Mock dependencies
jest.mock("@/utils/redux/mealPlan/mealPlanSlice/actions", () => ({
  __esModule: true,
  getMealPlanRecipesAction: jest.fn(),
}));

jest.mock("@/utils/redux/mealPlan/mealPlanSlice", () => ({
  __esModule: true,
  setMealPlanData: jest.fn().mockImplementation((payload) => ({
    type: "mealPlan/setMealPlanData",
    payload,
  })),
}));

jest.mock("@/services/algolia", () => ({
  __esModule: true,
  fetchDataFromAlgoliaById: jest.fn(),
  algoliaConfig: {
    indexNames: { recipes: "dxp_recipes_en" },
  },
}));

const mockDispatch = jest.fn().mockImplementation((action) => {
  if (typeof action === "function") {
    return action(mockDispatch);
  }
  return action;
});

describe("MealPlan Utilities", () => {
  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    jest.clearAllMocks();
  });

  describe("fetchAndUpdateMealData", () => {
    it("should return early if mealPlanRecipes is empty or undefined", async () => {
      await fetchAndUpdateMealData([], mockDispatch);
      expect(fetchDataFromAlgoliaById).not.toHaveBeenCalled();
      expect(mockDispatch).not.toHaveBeenCalled();

      await fetchAndUpdateMealData(undefined, mockDispatch);
      expect(fetchDataFromAlgoliaById).not.toHaveBeenCalled();
      expect(mockDispatch).not.toHaveBeenCalled();
    });

    it("should handle null or undefined response.results", async () => {
      const mealPlanRecipes = [{ recipe_id: "r1" }];
      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: null,
      });

      await fetchAndUpdateMealData(mealPlanRecipes, mockDispatch);

      expect(fetchDataFromAlgoliaById).toHaveBeenCalledWith([
        { indexName: "dxp_recipes_en", objectID: "r1" },
      ]);
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "mealPlan/setMealPlanData",
          payload: expect.arrayContaining([
            expect.objectContaining({
              recipe_id: "r1",
              title: "This recipe is no longer available.",
              image: "",
              featuredImage: "",
              ingredients: [],
              totalTime: "",
              pageSlug: undefined,
            }),
          ]),
        })
      );
    });

    it("should filter out null items from response.results", async () => {
      const mealPlanRecipes = [
        { recipe_id: "r1", meal_type_id: 1 },
        { recipe_id: "r2", meal_type_id: 2 },
      ];
      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [
          null,
          {
            objectID: "r1",
            title: "Recipe 1",
            attachments: ["/img1.jpg"],
            ingredients: ["item1"],
            pageSlug: "recipe1",
          },
          null,
        ],
      });

      await fetchAndUpdateMealData(mealPlanRecipes, mockDispatch);

      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "mealPlan/setMealPlanData",
          payload: expect.arrayContaining([
            expect.objectContaining({
              recipe_id: "r1",
              title: "Recipe 1",
              image: "/img1.jpg",
              ingredients: ["item1"],
              pageSlug: "recipe1",
              meal_type_id: 1,
            }),
            expect.objectContaining({
              recipe_id: "r2",
              title: "This recipe is no longer available.",
              image: "",
              ingredients: [],
              pageSlug: undefined,
              meal_type_id: 2,
            }),
          ]),
        })
      );
    });

    it("should handle missing recipe match in validResults", async () => {
      const mealPlanRecipes = [{ recipe_id: "r3", meal_type_id: 1 }];
      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [{ objectID: "r1", title: "Recipe 1" }],
      });

      await fetchAndUpdateMealData(mealPlanRecipes, mockDispatch);

      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "mealPlan/setMealPlanData",
          payload: expect.arrayContaining([
            expect.objectContaining({
              recipe_id: "r3",
              title: "This recipe is no longer available.",
              image: "",
              featuredImage: "",
              ingredients: [],
              totalTime: "",
              pageSlug: undefined,
              meal_type_id: 1,
            }),
          ]),
        })
      );
    });

    it("should handle missing or invalid attachments for image", async () => {
      const mealPlanRecipes = [
        { recipe_id: "r1", meal_type_id: 1 },
        { recipe_id: "r2", meal_type_id: 2 },
        { recipe_id: "r3", meal_type_id: 3 },
      ];
      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [
          {
            objectID: "r1",
            title: "Recipe 1",
            attachments: ["/img1.jpg"],
            ingredients: ["item1"],
          },
          { objectID: "r2", title: "Recipe 2", attachments: null },
          { objectID: "r3", title: "Recipe 3", attachments: [] },
        ],
      });

      await fetchAndUpdateMealData(mealPlanRecipes, mockDispatch);

      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "mealPlan/setMealPlanData",
          payload: expect.arrayContaining([
            expect.objectContaining({
              recipe_id: "r1",
              image: "/img1.jpg",
              meal_type_id: 1,
            }),
            expect.objectContaining({
              recipe_id: "r2",
              image: "",
              meal_type_id: 2,
            }),
            expect.objectContaining({
              recipe_id: "r3",
              image: "",
              meal_type_id: 3,
            }),
          ]),
        })
      );
    });

    it("should handle missing cooking object for totalTime", async () => {
      const mealPlanRecipes = [
        { recipe_id: "r1", meal_type_id: 1 },
        { recipe_id: "r2", meal_type_id: 2 },
      ];
      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [
          {
            objectID: "r1",
            title: "Recipe 1",
            cooking: { totalTime: "30 mins" },
          },
          { objectID: "r2", title: "Recipe 2", cooking: null },
        ],
      });

      await fetchAndUpdateMealData(mealPlanRecipes, mockDispatch);

      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "mealPlan/setMealPlanData",
          payload: expect.arrayContaining([
            expect.objectContaining({
              recipe_id: "r1",
              totalTime: "30 mins",
              meal_type_id: 1,
            }),
            expect.objectContaining({
              recipe_id: "r2",
              totalTime: "",
              meal_type_id: 2,
            }),
          ]),
        })
      );
    });

    it("should handle undefined pageSlug", async () => {
      const mealPlanRecipes = [{ recipe_id: "r1", meal_type_id: 1 }];
      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [{ objectID: "r1", title: "Recipe 1", pageSlug: undefined }],
      });

      await fetchAndUpdateMealData(mealPlanRecipes, mockDispatch);

      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "mealPlan/setMealPlanData",
          payload: expect.arrayContaining([
            expect.objectContaining({
              recipe_id: "r1",
              pageSlug: undefined,
              meal_type_id: 1,
            }),
          ]),
        })
      );
    });

    it("should handle errors from fetchDataFromAlgoliaById", async () => {
      const mealPlanRecipes = [{ recipe_id: "r1" }];
      (fetchDataFromAlgoliaById as jest.Mock).mockRejectedValue(
        new Error("Algolia fetch failed")
      );

      await fetchAndUpdateMealData(mealPlanRecipes, mockDispatch);

      expect(fetchDataFromAlgoliaById).toHaveBeenCalledWith([
        { indexName: "dxp_recipes_en", objectID: "r1" },
      ]);
      expect(mockDispatch).not.toHaveBeenCalled();
      expect(console.error).toHaveBeenCalledWith(
        "Error fetching data from Algolia:",
        expect.objectContaining({
          message: "Algolia fetch failed",
        })
      );
    });

    it("should handle mealPlanRecipeList parameter with no Algolia data", async () => {
      const mealPlanRecipes = [{ recipe_id: "r1", meal_type_id: 1 }];
      const mealPlanRecipeList = [
        {
          recipe_id: "r1",
          title: "Custom Recipe",
          image: "/custom.jpg",
          pageSlug: "custom",
          meal_type_id: 1,
        },
      ];
      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [], // No Algolia data
      });

      await fetchAndUpdateMealData(
        mealPlanRecipes,
        mockDispatch,
        mealPlanRecipeList
      );

      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "mealPlan/setMealPlanData",
          payload: expect.arrayContaining([
            expect.objectContaining({
              recipe_id: "r1",
              title: "This recipe is no longer available.",
              image: "",
              pageSlug: undefined,
              meal_type_id: 1,
            }),
          ]),
        })
      );
    });

    it("should sort mealPlanRecipes by meal_type_id", async () => {
      const mealPlanRecipes = [
        { recipe_id: "r1", meal_type_id: 2 },
        { recipe_id: "r2", meal_type_id: 1 },
      ];
      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [
          { objectID: "r1", title: "Recipe 1", attachments: ["/img1.jpg"] },
          { objectID: "r2", title: "Recipe 2", attachments: ["/img2.jpg"] },
        ],
      });

      await fetchAndUpdateMealData(mealPlanRecipes, mockDispatch);

      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "mealPlan/setMealPlanData",
          payload: [
            expect.objectContaining({
              recipe_id: "r2",
              title: "Recipe 2",
              image: "/img2.jpg",
              meal_type_id: 1,
            }),
            expect.objectContaining({
              recipe_id: "r1",
              title: "Recipe 1",
              image: "/img1.jpg",
              meal_type_id: 2,
            }),
          ],
        })
      );
    });
  });

  describe("setAllMealPlanDataFunc", () => {
    it("should not call anything if Uid is invalid", async () => {
      await setAllMealPlanDataFunc(null, mockDispatch, "token");
      expect(getMealPlanRecipesAction).not.toHaveBeenCalled();
    });

    it("should dispatch getMealPlanRecipesAction and fetch algolia data", async () => {
      (getMealPlanRecipesAction as unknown as jest.Mock).mockResolvedValue({
        payload: { data: [{ recipe_id: "r1", meal_type_id: 1 }] },
      });

      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [{ objectID: "r1", title: "Test", attachments: ["/img.jpg"] }],
      });

      await setAllMealPlanDataFunc("uid123", mockDispatch, "token");

      expect(getMealPlanRecipesAction).toHaveBeenCalled();
      expect(fetchDataFromAlgoliaById).toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("fetchDataFromAlgolia", () => {
    it("should return undefined if input is empty", async () => {
      const result = await fetchDataFromAlgolia([]);
      expect(result).toBeUndefined();
    });

    it("should fetch and return formatted recipe data", async () => {
      const sample = [{ recipe_id: "r2", meal_type_id: 2 }];
      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [{ objectID: "r2", title: "Mock Recipe", pageSlug: "mock" }],
      });

      const result = await fetchDataFromAlgolia(sample);
      expect(result?.[0]).toMatchObject({
        title: "Mock Recipe",
        pageSlug: "mock",
        meal_type_id: 2,
      });
    });
  });

  describe("fetchMealPlanDataFun", () => {
    it("should return 401 if payload response is 401", async () => {
      (getMealPlanRecipesAction as unknown as jest.Mock).mockResolvedValue({
        payload: { status: 401 },
      });

      const result = await fetchMealPlanDataFun(
        "uid",
        "2025-06-10",
        "2025-06-12",
        mockDispatch,
        "token"
      );
      expect(result).toEqual({ status: 401 });
    });

    it("should return sorted and formatted meal plan data", async () => {
      (getMealPlanRecipesAction as unknown as jest.Mock).mockResolvedValue({
        payload: { data: [{ recipe_id: "r3", meal_type_id: 1 }] },
      });

      (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
        results: [{ objectID: "r3", title: "Title 3", pageSlug: "slug" }],
      });

      const result = await fetchMealPlanDataFun(
        "uid",
        "2025-06-10",
        "2025-06-12",
        mockDispatch,
        "token"
      );
      expect(result?.[0]).toMatchObject({ title: "Title 3", pageSlug: "slug" });
    });
  });

  describe("groupMealsByDateAndType", () => {
    it("should group and sort meal data correctly", () => {
      const input = [
        {
          schedule_date: "2025-06-15",
          meal_type_id: 2,
          id: "1",
          title: "Pasta",
          pageSlug: "pasta",
        },
        {
          schedule_date: "2025-06-14",
          meal_type_id: 1,
          id: "2",
          title: "Salad",
          pageSlug: "salad",
        },
      ];
      const grouped = groupMealsByDateAndType(input);
      expect(Object.keys(grouped)).toEqual(["2025-06-14", "2025-06-15"]);
      expect(grouped["2025-06-14"]["1"][0].title).toBe("Salad");
    });
  });

  describe("getMealCategoryName", () => {
    it("should return correct name for valid ID", () => {
      const result = getMealCategoryName(2, ["A", "B", "C"]);
      expect(result).toBe("B");
    });

    it("should return 'Unknown' for invalid ID", () => {
      expect(getMealCategoryName(0, ["A"])).toBe("Unknown");
      expect(getMealCategoryName(5, ["A"])).toBe("Unknown");
      expect(getMealCategoryName(null, ["A"])).toBe("Unknown");
    });
  });
});

describe("fetchDataFromAlgolia", () => {
  it("should handle null or undefined response.results", async () => {
    const selectedMealPlanRecipes = [{ recipe_id: "r1" }];
    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
      results: null,
    });

    const result = await fetchDataFromAlgolia(selectedMealPlanRecipes);

    expect(fetchDataFromAlgoliaById).toHaveBeenCalledWith([
      { indexName: "dxp_recipes_en", objectID: "r1" },
    ]);
    expect(result).toEqual([
      expect.objectContaining({
        recipe_id: "r1",
        title: "This recipe is no longer available.",
        image: "",
        featuredImage: "",
        totalTime: "",
        pageSlug: undefined,
      }),
    ]);
  });

  it("should filter out null items from response.results", async () => {
    const selectedMealPlanRecipes = [{ recipe_id: "r1" }, { recipe_id: "r2" }];
    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
      results: [
        null,
        {
          objectID: "r1",
          title: "Recipe 1",
          attachments: ["/img1.jpg"],
          ingredients: ["item1"],
          pageSlug: "recipe1",
        },
        null,
      ],
    });

    const result = await fetchDataFromAlgolia(selectedMealPlanRecipes);

    expect(result).toEqual([
      expect.objectContaining({
        recipe_id: "r1",
        title: "Recipe 1",
        image: "/img1.jpg",
        pageSlug: "recipe1",
        featuredImage: "",
        totalTime: "",
      }),
      expect.objectContaining({
        recipe_id: "r2",
        title: "This recipe is no longer available.",
        image: "",
        pageSlug: undefined,
        featuredImage: "",
        totalTime: "",
      }),
    ]);
  });

  it("should handle missing recipe match in validResults", async () => {
    const selectedMealPlanRecipes = [{ recipe_id: "r3" }];
    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
      results: [{ objectID: "r1", title: "Recipe 1" }],
    });

    const result = await fetchDataFromAlgolia(selectedMealPlanRecipes);

    expect(result).toEqual([
      expect.objectContaining({
        recipe_id: "r3",
        title: "This recipe is no longer available.",
        image: "",
        featuredImage: "",
        totalTime: "",
        pageSlug: undefined,
      }),
    ]);
  });

  it("should handle missing or invalid attachments for image", async () => {
    const selectedMealPlanRecipes = [
      { recipe_id: "r1" },
      { recipe_id: "r2" },
      { recipe_id: "r3" },
    ];
    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
      results: [
        {
          objectID: "r1",
          title: "Recipe 1",
          attachments: ["/img1.jpg"],
          ingredients: ["item1"],
        },
        { objectID: "r2", title: "Recipe 2", attachments: null },
        { objectID: "r3", title: "Recipe 3", attachments: [] },
      ],
    });

    const result = await fetchDataFromAlgolia(selectedMealPlanRecipes);

    expect(result).toEqual([
      expect.objectContaining({ recipe_id: "r1", image: "/img1.jpg" }),
      expect.objectContaining({ recipe_id: "r2", image: "" }),
      expect.objectContaining({ recipe_id: "r3", image: "" }),
    ]);
  });

  it("should handle undefined pageSlug", async () => {
    const selectedMealPlanRecipes = [{ recipe_id: "r1" }];
    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
      results: [{ objectID: "r1", title: "Recipe 1", pageSlug: undefined }],
    });

    const result = await fetchDataFromAlgolia(selectedMealPlanRecipes);

    expect(result).toEqual([
      expect.objectContaining({
        recipe_id: "r1",
        pageSlug: undefined,
      }),
    ]);
  });

  it("should handle null title", async () => {
    const selectedMealPlanRecipes = [{ recipe_id: "r1" }];
    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
      results: [{ objectID: "r1", title: null }],
    });

    const result = await fetchDataFromAlgolia(selectedMealPlanRecipes);

    expect(result).toEqual([
      expect.objectContaining({
        recipe_id: "r1",
        title: "This recipe is no longer available.",
        image: "",
        pageSlug: undefined,
      }),
    ]);
  });
});

describe("groupMealsByDateAndType", () => {
  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    jest.clearAllMocks();
  });

  it("should return empty array for non-array input", () => {
    const result = groupMealsByDateAndType(null);
    expect(result).toEqual([]);
  });

  it("should handle title being undefined or null", () => {
    const input = [
      {
        id: "1",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: undefined,
      },
      { id: "2", schedule_date: "2025-06-15", meal_type_id: 1, title: null },
      { id: "3", schedule_date: "2025-06-15", meal_type_id: 1, title: "Pasta" },
    ];
    const result = groupMealsByDateAndType(input);

    expect(result["2025-06-15"]["1"]).toEqual([
      expect.objectContaining({ id: "1", title: "This recipe is no longer available." }),
      expect.objectContaining({ id: "2", title: "This recipe is no longer available." }),
      expect.objectContaining({ id: "3", title: "Pasta" }),
    ]);
  });

  it("should handle pageSlug being undefined", () => {
    const input = [
      {
        id: "1",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: "Pasta",
        pageSlug: undefined,
      },
      {
        id: "2",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: "Salad",
        pageSlug: "salad",
      },
    ];
    const result = groupMealsByDateAndType(input);

    expect(result["2025-06-15"]["1"]).toEqual([
      expect.objectContaining({ id: "1", pageSlug: undefined }),
      expect.objectContaining({ id: "2", pageSlug: "salad" }),
    ]);
  });

  it("should handle image being array, empty array, null, or undefined", () => {
    const input = [
      {
        id: "1",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: "Pasta",
        image: ["/img1.jpg"],
      },
      {
        id: "2",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: "Salad",
        image: [],
      },
      {
        id: "3",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: "Soup",
        image: null,
      },
      {
        id: "4",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: "Bread",
        image: undefined,
      },
    ];
    const result = groupMealsByDateAndType(input);

    expect(result["2025-06-15"]["1"]).toEqual([
      expect.objectContaining({ id: "1", image: "/img1.jpg" }),
      expect.objectContaining({ id: "2", image: "" }),
      expect.objectContaining({ id: "3", image: "" }),
      expect.objectContaining({ id: "4", image: "" }),
    ]);
  });

  it("should handle featuredImage and totalTime being undefined or null", () => {
    const input = [
      {
        id: "1",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: "Pasta",
        featuredImage: undefined,
        totalTime: undefined,
      },
      {
        id: "2",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: "Salad",
        featuredImage: null,
        totalTime: null,
      },
      {
        id: "3",
        schedule_date: "2025-06-15",
        meal_type_id: 1,
        title: "Soup",
        featuredImage: "/featured.jpg",
        totalTime: "30 mins",
      },
    ];
    const result = groupMealsByDateAndType(input);

    expect(result["2025-06-15"]["1"]).toEqual([
      expect.objectContaining({ id: "1", featuredImage: "", totalTime: "" }),
      expect.objectContaining({ id: "2", featuredImage: "", totalTime: "" }),
      expect.objectContaining({
        id: "3",
        featuredImage: "/featured.jpg",
        totalTime: "30 mins",
      }),
    ]);
  });

  it("should group and sort by schedule_date and meal_type_id", () => {
    const input = [
      { id: "1", schedule_date: "2025-06-16", meal_type_id: 2, title: "Pasta" },
      { id: "2", schedule_date: "2025-06-15", meal_type_id: 1, title: "Salad" },
      { id: "3", schedule_date: "2025-06-15", meal_type_id: 2, title: "Soup" },
    ];
    const result = groupMealsByDateAndType(input);

    expect(Object.keys(result)).toEqual(["2025-06-15", "2025-06-16"]);
    expect(result["2025-06-15"]["1"]).toEqual([
      expect.objectContaining({ id: "2", title: "Salad" }),
    ]);
    expect(result["2025-06-15"]["2"]).toEqual([
      expect.objectContaining({ id: "3", title: "Soup" }),
    ]);
    expect(result["2025-06-16"]["2"]).toEqual([
      expect.objectContaining({ id: "1", title: "Pasta" }),
    ]);
  });
});
