"use server";
import aemInstance from "./config";
import { callAdobeAuthAction } from "@/utils/adobeAuth";

const axiosInstance = aemInstance();
const BASE_URL = process.env.NEXT_PUBLIC_AEM_PATH_URL as string;
const REVALIDATE_TIME =
  Number(process.env.NEXT_PUBLIC_REVALIDATE_TIME) || 172800;

const authEnable = process.env.ADOBE_IO_AUTH_ENABLE === "true" ? true : false;

export const fetchAemContent = async (path: string, tag?: string) => {
  try {
    if (!tag) tag = "AEM_Content_revalidate";

    const token = await callAdobeAuthAction();

    const headers: HeadersInit = {
      ...(authEnable && { Authorization: `Bearer ${token}` }),
    };

    // Build the fetch options
    const fetchOptions: RequestInit & { next?: { tags: string[]; revalidate: number } } = {
      method: "GET",
      headers,
    };
  
    if (tag) {
      (fetchOptions as any).next = {
        tags: [tag],
        revalidate: REVALIDATE_TIME,
      };
    }

    const res = await fetch(`${BASE_URL}/${path}`, fetchOptions);

    if (!res.ok) {
      throw new Error(`Fetch failed with status ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("API call failed:", error);
  }
};

export const fetchAemRecipeData = async (tag?: string) => {
  try {
    if (!tag) tag = "recipe-data";
    const token = await callAdobeAuthAction();
    const url = `${BASE_URL}/content/empire/${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/en/recipes.model.json`;
    const headers: HeadersInit = {};
    if (authEnable && token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    const response = await fetch(url, {
      method: "GET",
      headers,
      next: { tags: [tag], revalidate: REVALIDATE_TIME },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response?.json();
    return data;
  } catch (error) {
    console.error("API call failed:", error);
  }
};

export const fetchAemArticlesData = async (tag?: string) => {
  try {
    if (!tag) tag = "articles-data";
    const token = await callAdobeAuthAction();
    const url = `${BASE_URL}/content/empire/${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/en/articles.model.json`;
    const headers: HeadersInit = {};
    if (authEnable && token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    const response = await fetch(url, {
      method: "GET",
      headers,
      next: { tags: [tag], revalidate: REVALIDATE_TIME },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API call failed:", error);
  }
};
export const fetchAemSearchDropDownData = async () => {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(
      `${BASE_URL}graphql/execute.json/empire-${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/searchDropDown`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(authEnable && { Authorization: `Bearer ${token}` }),
        },
        next: { tags: ["search-dropdown"], revalidate: REVALIDATE_TIME },
      }
    );
    if (response.ok) {
      const res = await response.json();
      return res?.data?.searchDropdownList?.items?.[0] ?? null;
    } else {
      throw new Error(
        `Failed to fetch search-dropdown data. Status: ${response.status}`
      );
    }
  } catch (error) {
    console.error(" Error fetching search-dropdown data:", error);
    return null;
  }
};

export const fetchAemSearchResultsData = async () => {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(
      `${BASE_URL}graphql/execute.json/empire-${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/searchResults`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(authEnable && { Authorization: `Bearer ${token}` }),
        },
        next: { tags: ["search-results"], revalidate: REVALIDATE_TIME },
      }
    );
    if (response.ok) {
      const res = await response.json();
      return res?.data?.searchResultsList?.items?.[0] ?? null;
    } else {
      throw new Error(
        `Failed to fetch search-results data. Status: ${response.status}`
      );
    }
  } catch (error) {
    console.error(" Error fetching search-results data:", error);
    return null;
  }
};

export async function fetchHeaderFooterData(url: string): Promise<{
  data: any;
} | null> {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(`${BASE_URL}/${url}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(authEnable && { Authorization: `Bearer ${token}` }),
      },
      next: { tags: ["header-footer"], revalidate: REVALIDATE_TIME },
    });

    if (!response.ok) {
      throw new Error(
        `Failed to fetch header-footer data. Status: ${response.status}`
      );
    }

    const res = await response.json();

    const data = res?.[":items"]?.["root"]?.[":items"] ?? null;
    return { data };
  } catch (error) {
    console.error(`Error fetching header-footer data:`, error);
    return null;
  }
}

// export async function fetchHeaderFooterData(): Promise<{
//   headerData: any;
//   footerData: any;
// } | null> {
//   try {
//     const token = await callAdobeAuthAction();
//     const response = await fetch(
//       `${BASE_URL}/content/empire/${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/en.model.json`,
//       {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           ...(authEnable && { Authorization: `Bearer ${token}` }),
//         },
//         next: { tags: ["header-footer"], revalidate: REVALIDATE_TIME },
//       }
//     );

//     if (!response.ok) {
//       throw new Error(
//         `Failed to fetch header-footer data. Status: ${response.status}`
//       );
//     }

//     const res = await response.json();

//     const headerData =
//       res?.[":items"]?.["root"]?.[":items"]?.["experiencefragment-header"]?.[
//         ":items"
//       ]?.["root"]?.[":items"] ?? null;

//     const footerData =
//       res?.[":items"]?.["root"]?.[":items"]?.["experiencefragment-footer"]?.[
//         ":items"
//       ]?.["root"]?.[":items"]?.["footer"] ?? null;

//     return { headerData, footerData };
//   } catch (error) {
//     console.error(`Error fetching header-footer data:`, error);
//     return null;
//   }
// }

export async function fetchContainerData(): Promise<{
  containerData: any;
} | null> {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(
      `${BASE_URL}/content/empire/${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/en.model.json`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(authEnable && { Authorization: `Bearer ${token}` }),
        },
        next: { tags: ["container"], revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch container data. Status: ${response.status}`
      );
    }

    const res = await response.json();

    const containerData =
      res?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.[
        "container"
      ]?.[":items"] ?? null;

    return { containerData };
  } catch (error) {
    console.error(`Error fetching container data:`, error);
    return null;
  }
}

export async function fetchSecondryContainerData(): Promise<{
  containerData: any;
} | null> {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(
      `${BASE_URL}/content/empire/${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/homepage-2.model.json`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(authEnable && { Authorization: `Bearer ${token}` }),
        },
        next: { tags: ["container"], revalidate: REVALIDATE_TIME },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch secondry container data. Status: ${response.status}`
      );
    }

    const res = await response.json();

    const containerData =
      res?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.[
        "container"
      ]?.[":items"] ?? null;

    return { containerData };
  } catch (error) {
    console.error(`Error fetching container data:`, error);
    return null;
  }
}

export async function fetchAemData(
  path: string,
  section: string
): Promise<any | null> {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(`${BASE_URL}${path}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(authEnable && { Authorization: `Bearer ${token}` }),
      },
      next: { tags: ["recipes-tag"], revalidate: REVALIDATE_TIME },
    });

    if (!response.ok) {
      throw new Error(
        `Failed to fetch ${section} data. Status: ${response.status}`
      );
    }

    const res = await response.json();
    switch (section) {
      case "RECIPE_DETAILS":
        return res?.data?.recipeDetailModelList?.items[0] ?? null;
      case "RECIPE_POPUP_MODEL_DATA":
        return res?.data?.recipePopUpModelList?.items[0] ?? null;
      case "MEAL_PLAN_PAGE_SECTION":
        return res?.data?.mealPlanningModelList?.items[0] ?? null;
      case "MEAL_PLAN_POPUP_SECTION":
        return res?.data?.mealPlanPopupModelList?.items[0] ?? null;
      case "RECIPE_FOR_YOU":
        return {
          recipeHeading:
            res[":items"]["root"][":items"]["container"][":items"]["container"][
              ":items"
            ]["sectionheadinglink_962894225"] ?? null,

          homePageRecipeBannerData:
            res[":items"]["root"][":items"]["container"][":items"]["container"][
              ":items"
            ]["columncontrol_1571525747"][":items"]["column-1"][":items"][
              "bscards"
            ] ?? null,

          recipeForYouData:
            res[":items"]["root"][":items"]["container"][":items"]["container"][
              ":items"
            ]["columncontrol_1571525747"][":items"]["column-2"][":items"][
              "recipesforyou"
            ]["recipeDetailsList"] ?? null,
        };

      case "RECIPE_AEM_DATA": {
        const items =
          res[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"];
        const recipeCategories =
          items?.["columncontrol"]?.[":items"]?.["column-2"]?.[":items"]?.[
            "recipescategories"
          ];
        return {
          aemFeaturedRecipe: {
            recipeHeading:
              items?.["columncontrol"][":items"]["column-2"][":items"][
                "sectionheadinglink_2146640361"
              ] ?? null,

            homePageRecipeBannerData:
              items?.["columncontrol"][":items"]["column-2"][":items"][
                "columncontrol"
              ][":items"]["column-1"][":items"]["bscards"] ?? null,

            featuredRecipe:
              items?.["columncontrol"][":items"]["column-2"][":items"][
                "columncontrol"
              ][":items"]["column-2"][":items"]["recipesforyou"][
                "recipeDetailsList"
              ] ?? null,
          },
          recipeCategories: {
            recipesCategoriesList:
              recipeCategories?.recipesCategoriesList ?? [],
            categoriestitle: recipeCategories?.categoriestitle ?? "",
            ":type": recipeCategories?.[":type"] ?? "",
          },
          recipe: {
            title:
              items?.["columncontrol"][":items"]["column-2"]?.[":items"]?.[
                "sectionheadinglink"
              ],
          },
        };
      }
      default:
        throw new Error("Invalid section specified");
    }
  } catch (error) {
    console.error(`Error fetching ${section} data:`, error);
    return null;
  }
}

export async function fetchAemMessages() {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(
      `${BASE_URL}graphql/execute.json/empire-${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/successErrorMessages`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(authEnable && { Authorization: `Bearer ${token}` }),
        },
        next: { tags: ["successErrorMessages"], revalidate: REVALIDATE_TIME },
      }
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch`);
    }

    const res = await response.json();

    return res?.data?.successAndErrorMessagesList?.items[0] ?? null;
  } catch (error) {
    console.log("Error fetching messages !", error);
    return null;
  }
}

// export const fetchAemContentPdp = async () => {
//   try {
//     const token = await callAdobeAuthAction();
//     const response = await axiosInstance.get(
//       "/graphql/execute.json/empire-${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/productDetailPage",
//       {
//         headers: {
//           ...(authEnable && { Authorization: `Bearer ${token}` }),
//         },
//       }
//     );
//     return response.data;
//   } catch (error) {
//     console.error("API call failed:", error);
//   }
// };

// export const fetchAemContentShopList = async () => {
//   try {
//     const token = await callAdobeAuthAction();
//     const response = await axiosInstance.get(
//       "/graphql/execute.json/empire-${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/shoppingListPageContent",
//       {
//         headers: {
//           ...(authEnable && { Authorization: `Bearer ${token}` }),
//         },
//       }
//     );
//     return response.data;
//   } catch (error) {
//     console.error("API call failed:", error);
//   }
// };

export const fetchAemContentPlp = async () => {
  try {
    const token = await callAdobeAuthAction();
    const response = await axiosInstance.get(
      `/content/empire/${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/en/products.model.json`,
      {
        headers: {
          ...(authEnable && { Authorization: `Bearer ${token}` }),
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("API call failed:", error);
  }
};

export const fetchShoppingSceneAemContent = async () => {
  try {
    const token = await callAdobeAuthAction();
    const response = await axiosInstance.get(
      `content/empire/${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/en/shopping-list.model.json`,
      {
        headers: {
          ...(authEnable && { Authorization: `Bearer ${token}` }),
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("API call failed:", error);
  }
};
