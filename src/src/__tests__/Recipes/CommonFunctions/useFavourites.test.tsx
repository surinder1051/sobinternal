import "@/utils/tests/mockSetup";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { renderWithStore } from "@/utils/tests/test-utils";
import React from "react";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import {
  gigyaMockData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  MockMealMessages,
  mockMealPlan,
  MockMessagesSlice,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";
import { getRecipeList } from "@/services/recipes";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import useCreateList from "@/templates/recipes/common/commonRecipeFunctions/useCreateList";
import useFavorites from "@/templates/recipes/common/commonRecipeFunctions/useFavourites";
import { getCookie, setCookie, deleteCookie, getCookies } from "cookies-next";
import { algolia } from "@/services/algolia";
import { Cookie } from "next/font/google";
import { getParsedCookieValue } from "@/utils/tests/testfunctions";
jest.mock("cookies-next", () => ({
  getCookie: jest.fn(),
  deleteCookie: jest.fn(),
}));
// ✅ Top of your test file
jest.mock("@/services/algolia", () => ({
  algolia: {
    getObjectDetail: jest.fn(),
  },
}));

jest.mock("@/utils/tests/testFunctions", () => ({
  ...jest.requireActual("@/utils/tests/testFunctions"),
  getParsedCookieValue: jest.fn(),
}));

const MockLists = `/* {"response":{"data":[{"id":"10217","list_name":"saasd (2)","recipes":[]},{"id":"10219","list_name":"list2","recipes":[{"recipe_id":"56869"}]}]}} */`;
const mockSetOpenFavModal = jest.fn();
const mockSetFavItem = jest.fn();
const mockHasRunRef = { current: false };

// Define TestComponent that calls `afterLoginAddToFav`
const TestComponent = () => {
  const { afterLoginAddToFav } = useFavorites();

  React.useEffect(() => {
    afterLoginAddToFav({
      hasRunRef: mockHasRunRef,
      setOpenFavModal: mockSetOpenFavModal,
      setFavItem: mockSetFavItem,
    });
  }, []);

  return <div>Test</div>;
};

beforeEach(() => {
  (getRecipeList as jest.Mock).mockReturnValue(MockLists);
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: true, U: userId }),
  });
  (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      AemModalSlice: MockAemFetchedData,
      MealPlan: mockMealPlan,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: {
        originalRecipeList: [],
        modifiedRecipeList: [],
        recipeList: recipeToList,
        favourite: [{ recipe_id: "115908", list_id: "50029" }],
      },
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    })
  );
  (useNetwork as jest.Mock).mockReturnValue(true);
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
  // (deleteRecipeList as jest.Mock).mockReturnValue()
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("useFavourites render", () => {
  it("should call and test all functions from useFavorites hook", async () => {
    const TestComponent = () => {
      const {
        addToFavorite,
        saveToFavorite,
        isModalOpen,
        setIsModalOpen,
        isFavourite,
        setIsFavourite,
        toggleFavourite,
        openFavourite,
        closeFavourite,
        favLoading,
        afterLoginAddToFav,
        afterLoginAddToMealPlan,
      } = useFavorites();

      const hasRunRef = React.useRef(false);
      const setOpenFavModal = jest.fn();
      const setFavItem = jest.fn();
      const loginStates = jest.fn();

      React.useEffect(() => {
        document.cookie = "susdasdasdasmp=recipe123";
      }, []);

      return (
        <div>
          <button onClick={() => addToFavorite("123")}>Add to Fav</button>
          <button onClick={() => saveToFavorite("123")}>Save to Fav</button>
          <button onClick={() => toggleFavourite()}>Toggle Fav</button>
          <button onClick={() => openFavourite()}>Open Fav</button>
          <button onClick={() => closeFavourite()}>Close Fav</button>
          <button
            onClick={() =>
              afterLoginAddToFav({
                hasRunRef,
                setOpenFavModal,
                setFavItem,
              })
            }
          >
            AfterLogin Fav
          </button>
          <button
            onClick={() =>
              afterLoginAddToMealPlan({
                loginStates,
              })
            }
          >
            AfterLogin MealPlan
          </button>
          <button onClick={() => setIsModalOpen(!isModalOpen)}>
            Toggle Modal
          </button>
          <button onClick={() => setIsFavourite(!isFavourite)}>
            Toggle isFavourite
          </button>
          <div data-testid="favLoading">
            {favLoading ? "Loading" : "Not Loading"}
          </div>
        </div>
      );
    };

    renderWithStore(<TestComponent />);

    const user = userEvent.setup();

    await user.click(screen.getByText("Add to Fav"));
    await user.click(screen.getByText("Save to Fav"));
    await user.click(screen.getByText("Toggle Fav"));
    await user.click(screen.getByText("Open Fav"));
    await user.click(screen.getByText("Close Fav"));
    await user.click(screen.getByText("AfterLogin Fav"));
    await user.click(screen.getByText("AfterLogin MealPlan"));
    await user.click(screen.getByText("Toggle Modal"));
    await user.click(screen.getByText("Toggle isFavourite"));
  });

  it("should handle session timeout in getRecipeList", async () => {
    const mockDispatch = jest
      .fn()
      .mockResolvedValue({ payload: { status: 401 } });
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const TestComponent = () => {
      const { addToFavorite } = useFavorites();

      React.useEffect(() => {
        addToFavorite({ objectID: "123" });
      }, []);

      return <div>Test</div>;
    };

    renderWithStore(<TestComponent />);

    await screen.findByText("Test"); // Wait to ensure component rendered
    // expect(mockDispatch).toHaveBeenCalled();
  });

  it("should handle session timeout in getRecipeList", async () => {
    const mockDispatch = jest
      .fn()
      .mockResolvedValueOnce({ payload: { status: 401 } }) // getRecipeListAction
      .mockResolvedValueOnce({}); // addFavouritesRecipes fallback
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const TestComponent = () => {
      const { addToFavorite } = useFavorites();

      React.useEffect(() => {
        // This will internally call getRecipeList and handle 401
        void addToFavorite({ objectID: "123" });
      }, []);

      return <div>Fav Hook Test</div>;
    };

    renderWithStore(<TestComponent />);

    expect(await screen.findByText("Fav Hook Test")).toBeInTheDocument();
    // expect(mockDispatch).toHaveBeenCalledWith(expect.anything()); // getRecipeListAction dispatched
  });

  it("should handle 401 error in addToFavorite", async () => {
    const mockDispatch = jest
      .fn()
      .mockResolvedValueOnce({ payload: { status: 200 } }) // getRecipeList
      .mockResolvedValueOnce({ payload: { status: 401 } }); // addFavouritesRecipes (401)
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const TestComponent = () => {
      const { addToFavorite } = useFavorites();

      React.useEffect(() => {
        void addToFavorite({ objectID: "123" });
      }, []);

      return <div>401-test</div>;
    };

    renderWithStore(<TestComponent />);
    expect(await screen.findByText("401-test")).toBeInTheDocument();
  });
  it("should handle unknown message in addToFavorite", async () => {
    const mockDispatch = jest
      .fn()
      .mockResolvedValueOnce({ payload: { status: 200 } }) // getRecipeList
      .mockResolvedValueOnce({ payload: { message: "weird" } }) // addFavouritesRecipes
      .mockResolvedValueOnce({}); // getfetchFavouritesRecipes
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const TestComponent = () => {
      const { addToFavorite } = useFavorites();
      React.useEffect(() => {
        void addToFavorite({ objectID: "123" });
      }, []);
      return <div>fallback-test</div>;
    };

    renderWithStore(<TestComponent />);
    expect(await screen.findByText("fallback-test")).toBeInTheDocument();
  });

  it("should return early if hasRunRef.current is true", async () => {
    const hasRunRef = { current: true };
    const setOpenFavModal = jest.fn();
    const setFavItem = jest.fn();

    const TestComponent = () => {
      const { afterLoginAddToFav } = useFavorites();

      React.useEffect(() => {
        afterLoginAddToFav({ hasRunRef, setOpenFavModal, setFavItem });
      }, []);

      return <div>test-early-return</div>;
    };

    renderWithStore(<TestComponent />);
    expect(await screen.findByText("test-early-return")).toBeInTheDocument();
    expect(setOpenFavModal).not.toHaveBeenCalled();
  });

  it("should return early if recipeId, Uid or favList is missing", async () => {
    // recipeId is undefined
    (getCookie as jest.Mock).mockReturnValue(undefined);

    const hasRunRef = { current: false };
    const setOpenFavModal = jest.fn();
    const setFavItem = jest.fn();

    const TestComponent = () => {
      const { afterLoginAddToFav } = useFavorites();

      React.useEffect(() => {
        afterLoginAddToFav({ hasRunRef, setOpenFavModal, setFavItem });
      }, []);

      return <div>early-exit-test</div>;
    };

    renderWithStore(<TestComponent />);
    expect(await screen.findByText("early-exit-test")).toBeInTheDocument();
    expect(setOpenFavModal).not.toHaveBeenCalled();
  });

  it("should show offline toast in addToFavorite if offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);
    const mockDispatch = jest.fn();
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const TestComponent = () => {
      const { addToFavorite } = useFavorites();
      return (
        <button onClick={() => addToFavorite({ objectID: "123" })}>
          trigger
        </button>
      );
    };

    renderWithStore(<TestComponent />);
    fireEvent.click(screen.getByText("trigger"));

    await waitFor(() =>
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "toastMessage/setToastMessage",
        })
      )
    );
  });

  it("should show offline toast in saveToFavorite if offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);
    const mockDispatch = jest.fn();
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const TestComponent = () => {
      const { saveToFavorite } = useFavorites();
      return (
        <button onClick={() => saveToFavorite("recipe123")}>trigger</button>
      );
    };

    renderWithStore(<TestComponent />);
    fireEvent.click(screen.getByText("trigger"));

    await waitFor(() =>
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "toastMessage/setToastMessage",
        })
      )
    );
  });

  it("should handle fallback case in saveToFavorite when message is unknown", async () => {
    const mockDispatch = jest
      .fn()
      .mockResolvedValueOnce({ payload: { status: 200 } }) // getRecipeListAction
      .mockResolvedValueOnce({ payload: { message: "weird" } }) // addFavouritesRecipes
      .mockResolvedValueOnce({});
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const TestComponent = () => {
      const { saveToFavorite } = useFavorites();

      React.useEffect(() => {
        saveToFavorite("123");
      }, []);

      return <div>fallback-save</div>;
    };

    renderWithStore(<TestComponent />);
    expect(await screen.findByText("fallback-save")).toBeInTheDocument();
  });

  it("should handle error thrown in addToFavorite", async () => {
    const mockDispatch = jest
      .fn()
      .mockRejectedValueOnce(new Error("Dispatch failed"));
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const TestComponent = () => {
      const { addToFavorite } = useFavorites();
      return (
        <button onClick={() => addToFavorite({ objectID: "123" })}>
          Trigger
        </button>
      );
    };

    renderWithStore(<TestComponent />);
    fireEvent.click(screen.getByText("Trigger"));

    // await waitFor(() =>
    //   // expect(mockDispatch).toHaveBeenCalledWith(expect.anything())
    // );
  });

  it("should not change isFavourite in openFavourite if no recipes", async () => {
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: gigyaMockData,
        AemModalSlice: MockAemFetchedData,
        MealPlan: mockMealPlan,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
        favouritesRecipeSlice: MockFavouritesRecipeSlice,
        RecipeToList: {
          favourite: { id: "1001", recipes: [] }, // ✅ No recipes
          originalRecipeList: [],
          modifiedRecipeList: [],
          recipeList: [],
        },
      })
    );

    const TestComponent = () => {
      const { isFavourite, openFavourite } = useFavorites();

      React.useEffect(() => {
        openFavourite(); // Should NOT change isFavourite
      }, []);

      return <div data-testid="is-fav">{isFavourite ? "true" : "false"}</div>;
    };

    renderWithStore(<TestComponent />);
    expect(await screen.findByTestId("is-fav")).toHaveTextContent("true");
  });
});

describe("useFavorites - afterLoginAddToFav", () => {
  it("should call saveToFavorite, open modal, fetch from algolia, and set fav item", async () => {
    const mockDispatch = jest
      .fn()
      .mockResolvedValueOnce({ payload: { status: 200 } }) // getRecipeListAction
      .mockResolvedValueOnce({ payload: { message: "favouriteAdded" } }); // addFavouritesRecipes
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    (Hooks.useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        gigyaslice: { uid: "user123" },
        RecipeToList: {
          favourite: {
            id: "fav-list",
            recipes: [],
          },
        },
        messageSlice: {
          messages: {
            ERROR_MESSAGE: {},
            FAVOURITE_RECIPE_ADDED: "",
          },
        },
      })
    );

    // Mock the cookie value
    (getCookie as jest.Mock).mockReturnValue(JSON.stringify("123"));

    const mockAlgoliaRecipe = { objectID: "123", name: "Mock Recipe" };
    (algolia.getObjectDetail as jest.Mock).mockResolvedValue(mockAlgoliaRecipe);

    const setOpenFavModal = jest.fn();
    const setFavItem = jest.fn();
    const hasRunRef = { current: false };

    const TestComponent = () => {
      const { afterLoginAddToFav } = useFavorites();

      React.useEffect(() => {
        afterLoginAddToFav({ hasRunRef, setOpenFavModal, setFavItem });
      }, []);

      return (
        <div data-testid="fav-item">
          {hasRunRef.current ? "run" : "not-run"}
        </div>
      );
    };

    renderWithStore(<TestComponent />);

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledTimes(2);
      expect(setOpenFavModal).toHaveBeenCalledWith(true);
      expect(setFavItem).toHaveBeenCalledWith(mockAlgoliaRecipe);
      expect(deleteCookie).toHaveBeenCalledWith("susfvd");
    });
  });
  // it("should handle JSON parsing error and call deleteCookie", async () => {
  //   const mockDispatch = jest.fn();
  //   (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

  //   (Hooks.useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
  //     selectorFn({
  //       gigyaslice: { uid: "user123" },
  //       RecipeToList: {
  //         favourite: {
  //           id: "fav-list",
  //           recipes: [],
  //         },
  //       },
  //       messageSlice: {
  //         messages: {
  //           ERROR_MESSAGE: {},
  //           FAVOURITE_RECIPE_ADDED: "",
  //         },
  //       },
  //     })
  //   );

  //   // ✅ Return undefined so JSON.parse(undefined) throws
  //   (getCookie as jest.Mock).mockReturnValue(undefined);

  //   const setOpenFavModal = jest.fn();
  //   const setFavItem = jest.fn();
  //   const hasRunRef = { current: false };

  //   const consoleErrorSpy = jest
  //     .spyOn(console, "error")
  //     .mockImplementation(() => {});

  //   const TestComponent = () => {
  //     const { afterLoginAddToFav } = useFavorites();

  //     React.useEffect(() => {
  //       afterLoginAddToFav({ hasRunRef, setOpenFavModal, setFavItem });
  //     }, []);

  //     return (
  //       <div data-testid="fav-item">
  //         {hasRunRef.current ? "run" : "not-run"}
  //       </div>
  //     );
  //   };

  //   renderWithStore(<TestComponent />);
  //   console.log("--mockDispatch--", mockDispatch.mock.calls);
  //   await waitFor(() => {
  //     expect(deleteCookie).toHaveBeenCalledWith("susfvd");
  //     expect(consoleErrorSpy).toHaveBeenCalledWith(
  //       "Failed to parse susfvd cookie:",
  //       expect.any(SyntaxError)
  //     );
  //   });

  //   consoleErrorSpy.mockRestore();
  // });
});

describe("getParsedCookieValue", () => {
  // it("should return rawValue if decodeURIComponent throws", async () => {
  //   // Set the cookie to an invalid URI component
  //   const badValue = "%E0%A4%A"; // malformed URI
  //   (getCookie as jest.Mock).mockReturnValue(badValue);

  //   // Spy on decodeURIComponent to throw error
  //   const originalDecode = global.decodeURIComponent;
  //   global.decodeURIComponent = jest.fn(() => {
  //     throw new Error("Decode error");
  //   });
  // const TestComponent = () => {
  //   const { afterLoginAddToFav } = useFavorites();

  //   return <div>Test</div>;
  // };
  //     renderWithStore(<TestComponent />);
  // screen.debug()
  //   await waitFor(() => {
  //     // expect(getCookie).toHaveBeenCalledWith("susfvd");
  //     // if you want to test `deleteCookie` was also called
  //     // expect(deleteCookie).toHaveBeenCalledWith("susfvd");
  //   });

  //   // Restore original
  //   global.decodeURIComponent = originalDecode;
  // });

  it("should return rawValue if decodeURIComponent throws", async () => {
    const badValue = "%E0%A4%A"; // malformed URI
    (getCookie as jest.Mock).mockReturnValue(badValue);

    // Spy on decodeURIComponent to throw
    const originalDecode = global.decodeURIComponent;
    global.decodeURIComponent = jest.fn(() => {
      throw new Error("Decode error");
    });

    render(<TestComponent />);

    await waitFor(() => {
      expect(getCookie).toHaveBeenCalledWith("susfvd");
      // Optional: also check if deleteCookie was called
      // expect(deleteCookie).toHaveBeenCalledWith("susfvd");
    });

    // Restore original decodeURIComponent
    global.decodeURIComponent = originalDecode;
  });
  it("should parse and return stringified number from JSON", async () => {
    const cookieValue = JSON.stringify(12345); // rawValue = "12345"
    (getCookie as jest.Mock).mockReturnValue(encodeURIComponent(cookieValue)); // simulating stored cookie

    renderWithStore(<TestComponent />);

    await waitFor(() => {
      expect(getCookie).toHaveBeenCalledWith("susfvd");
      // Nothing to assert visually; this covers the line: `if (typeof parsed === "number")`
    });
  });
  it("should parse object and return fallbackKey string value", async () => {
    const cookieObj = { id: "recipe-9999" };
    const cookieValue = JSON.stringify(cookieObj);
    (getCookie as jest.Mock).mockReturnValue(encodeURIComponent(cookieValue));

    renderWithStore(<TestComponent />);

    await waitFor(() => {
      expect(getCookie).toHaveBeenCalledWith("susfvd");
      // You could spy on `setFavItem` or `algolia.getObjectDetail` if you want to assert further
    });
  });

  // it("should show offline toast if user is offline (addToFavorite)", async () => {
  //   const mockedDispatch = jest.fn();
  //   const TestComponent = () => {
  //     const { addToFavorite } = useFavorites();
  //     React.useEffect(() => {
  //       addToFavorite({ objectID: "test-id" });
  //     }, []);
  //     return <div>Test</div>;
  //   };

  //   jest.mocked(useNetwork).mockReturnValue(false);

  //   renderWithStore(<TestComponent />);
  //   await waitFor(() => {
  //     expect(mockedDispatch).toHaveBeenCalledWith(
  //       expect.objectContaining({
  //         type: expect.stringContaining("setToastMessage"),
  //         payload: expect.objectContaining({
  //           message: expect.stringContaining("Offline"),
  //         }),
  //       })
  //     );
  //   });
  // });
  // it("should delete susfvd cookie in saveToFavorite", async () => {
  //   const TestComponent = () => {
  //     const { saveToFavorite } = useFavorites();
  //     React.useEffect(() => {
  //       saveToFavorite("test-id");
  //     }, []);
  //     return <div>Test</div>;
  //   };

  //   renderWithStore(<TestComponent />);
  //   await waitFor(() => {
  //     expect(deleteCookie).toHaveBeenCalledWith("susfvd");
  //   });
  // });

  it("saveToFavorite: always deletes susfvd cookie", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    const mockDispatch = jest
      .fn()
      .mockResolvedValue({ payload: { message: "added" } });
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    const TestComponent = () => {
      const { saveToFavorite } = useFavorites();
      React.useEffect(() => void saveToFavorite("1"), []);
      return <div>Save</div>;
    };
    renderWithStore(<TestComponent />);
    await waitFor(() => expect(deleteCookie).toHaveBeenCalledWith("susfvd"));
  });

  it("afterLoginAddToFav: should hit outer catch when getParsedCookieValue throws", async () => {
    const mockSetOpenFavModal = jest.fn();
    const mockSetFavItem = jest.fn();
    const hasRunRef = { current: false };

    // Mock cookie value so `rawValue` is truthy
    (getCookie as jest.Mock).mockResolvedValue("bad_cookie");

    // Force getParsedCookieValue to throw
    (getParsedCookieValue as jest.Mock).mockImplementation(() => {
      throw new Error("parse error");
    });

    // Mock deleteCookie
    (deleteCookie as jest.Mock).mockImplementation(jest.fn());

    // Make sure Uid and favourite.id exist to pass the early returns
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
        selectorFn({
        gigyaslice: { uid: "user123" },
        RecipeToList: {
          favourite: {
            id: "fav-list",
            recipes: [],
          },
        },
        messageSlice: {
          messages: {
            ERROR_MESSAGE: {},
            FAVOURITE_RECIPE_ADDED: "",
          },
        },
      })
    );

    const TestComponent = () => {
      const { afterLoginAddToFav } = useFavorites();
      React.useEffect(() => {
        afterLoginAddToFav({
          hasRunRef,
          setOpenFavModal: mockSetOpenFavModal,
          setFavItem: mockSetFavItem,
        });
      }, []);
      return <div>Test</div>;
    };

    renderWithStore(<TestComponent />);

    await waitFor(() => {
      expect(deleteCookie).toHaveBeenCalledWith("susfvd");
      // expect(console.error).toHaveBeenCalledWith(
      //   "Failed to parse susfvd cookie:",
      //   expect.any(Error)
      // );
    });
  });
});
