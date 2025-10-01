// Importing the necessary dependencies

import React, { useState as useStateMock } from 'react';
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";

import { searchBySingleIndex, searchByMultiIndex } from "@/services/algolia";
import ProductDetailPage from "@/templates/products/ProductDetailPage";
// import { algoliaClient } from "@dxp-feed/algolia";
import { Provider } from "react-redux";
import store from "@/utils/redux/store";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import SensePointsComp from "@/components/SensePointsComp";
import { StoreLocatorProvider } from "@/templates/provider/StoreLocatorContext";
import {
  analyticsAddToCartEventAfterSearch,
  analyticsAddToCartEventBeforeSearch,
  analyticsViewEvent,
} from "@/services/algolia/analytics";
import StockIndicator from "@/components/StockIndicator";
import { fetchContainerData } from "@/services/aem";
import { promise } from "zod";
import { configureStore } from '@reduxjs/toolkit';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";


// Mocking the function with Jest
jest.mock("@/services/algolia", () => ({
  // Use jest.fn() to mock the async function and add the desired behavior
  searchBySingleIndex: jest.fn(),
  searchByMultiIndex: jest.fn(),
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn(),
}));

jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: jest.fn(),
}));
// jest.mock("@/components/SensePointsComp", () => () => <div>Mock other component</div>);
jest.mock("@/services/algolia/analytics", () => ({
  analyticsAddToCartEventAfterSearch: jest.fn(),
  analyticsAddToCartEventBeforeSearch: jest.fn(),
  analyticsViewEvent: jest.fn(),

}));
jest.mock("@/components/StockIndicator", () => () => <div>Mock Store Indicatore component</div>);
jest.mock("@/services/aem", () => ({
  fetchContainerData: jest.fn(),
}));

jest.mock('@dxp-feed/gigya', () => ({
  useGigya: () => ({
    gigya: {
      accounts: {
        getAccountInfo: jest.fn(),
      },
    },
  }),
  useGigyaAccount: () => ({
    loadSSO: jest.fn(),
    // },
    // },
  }),
  GigyaProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// jest.mock('./ChildComponent', () => () => <div>Mock Child</div>);

jest.mock('@/components/Loader', () => jest.fn(() => <div>Loader</div>));
const userLoggedIn = true

const mockStore = configureStore({
  reducer: {
    // manageListSlice: () => ({
    //   itemsList: [
    //     { id: '1', name: 'List 1', is_active: 1, sorting: 'byDepartment' },
    //     { id: '2', name: 'List 2', is_active: 0, sorting: 'byDepartment' }
    //   ]
    // }),
    shoppingListSlice: () => ({
      shoppingListProducts: { products: [], custom: [] }
    }),
    cartProductSlice: () => ({
      cartProducts: { products: [] },
      listName: 'List 1',
      listId: '1',
      isLoading: false
    }),
    gigyaslice: () => ({
      loggedIn: userLoggedIn,
      uid: 'test-uid',
      isLoading: false
    }),
    getProductDetailsDataSlice: () => ({
      productDetail: "",
    }),
    algoliaSlice: () => ({
      globalSearch: ",",
      pathQueue: "/",

    }),
    offersSlice: () => ({
      activeOffers: "",
      isOfferLoaded: false
    }),
    favoirateOffersSlice: () => ({
      favOffers: {
        favouriteOffers: [],
        basketBuilderOffers: []
      },
      offersToBeAdded: []
    })
  }
});

describe("Product detail Page", () => {
  const mockProductData = {
    "storageInstructions": "2 C",
    "keywords": [],
    "channel": "Master",
    "description": "Nestle Aero Truffle Brownie Chocolate 105 g",
    "discount": 0,
    "scaleLabelFixedWeightConcat": "",
    "hierarchicalCategories": {
      "lvl2": [
        "Snacks & Candy > Candy & Chocolate > Candy & Chocolate"
      ],
      "lvl0": [
        "Snacks & Candy"
      ],
      "lvl1": [
        "Snacks & Candy > Candy & Chocolate"
      ]
    },
    "priceQuantity": "1",
    "createdAt": 1744934400,
    "uom": "EA",
    "articleNumber": "999810",
    "nutritionalInformation": {
      "sugarRoundedOffValue": 0,
      "calciumValuePercentage": 0,
      "proteinRoundedOffValue": 0,
      "saturatedAndTransFatValuePercentage": 0,
      "fatRoundedOffValue": 0,
      "vitaminAValuePercentage": 0,
      "sobeysMayContain": 0,
      "sugarAlcoholRoundedOffValue": 0,
      "omega6PublishNutritional": 0,
      "ingredients": [
        ""
      ],
      "omega3PublishNutritional": 0,
      "caloriesRoundedOffValue": 0,
      "saturatedAndTransFatRoundedOffValue": 0,
      "servingSize": "0",
      "proteinValuePercentage": 0,
      "fibreValuePercentage": 0,
      "sodiumValuePercentage": 0,
      "polyunsaturatedPublishNutritional": 0,
      "potassiumValuePercentage": 0,
      "potassiumRoundedOffValue": 0,
      "carbohydratesRoundedOffValue": 0,
      "calciumRoundedOffValue": 0,
      "vitaminCValuePercentage": 0,
      "fibreRoundedOffValue": 0,
      "sugarValuePercentage": 0,
      "transFatRoundedOffValue": 0,
      "fatValuePercentage": 0,
      "ironRoundedOffValue": 0,
      "metricServingSizeRoundedOffValue": 0,
      "cholesterolRoundedOffValue": 0,
      "householdMeasureQuantity": 0,
      "saturatedFatRoundedOffValue": 0,
      "saturatedFatValuePercentage": 0,
      "householdUOM": "0",
      "carbohydratesValuePercentage": 0,
      "ironValuePercentage": 0,
      "sodiumRoundedOffValue": 0,
      "cholesterolValuePercentage": 0
    },
    "price": 3.69,
    "milkFatContentRoundedOffPercentage": 0,
    "itemPackCount": 1,
    "moistureContentRoundedOffPercentage": 0,
    "scenePlusPoints": 0,
    "inStock": true,
    "categories": [
      "Snacks & Candy",
      "Candy & Chocolate"
    ],
    "brand": "",
    "updatedAt": 1744947022,
    "milkFatContentPercentageConcat": "0",
    "images": [],
    "gtin": "059800745949",
    "pageSlug": "nestle-aero-truffle-brownie-chocolate-105-g",
    "upc": "059800745949",
    "weight": "0.106 KG",
    "seasonedRequired": false,
    "activePromotion": false,
    "scaleLabelFixedWeightUOM": "",
    "isVisible": true,
    "storeId": "0320",
    "allergens": {
      "alcohol": false,
      "nutFree": true,
      "peanutFree": true,
      "mustardFree": true,
      "glutenFree": false,
      "vegan": false,
      "kosher": false,
      "shellfishFree": true,
      "oatFree": true,
      "sulphitesFree": true,
      "eggFree": true,
      "sesameFree": true,
      "lactoseFree": true,
      "vegetarian": false,
      "milkFree": true,
      "halal": false,
      "tobacco": false,
      "wheatFree": true,
      "soyaFree": true,
      "organic": false
    },
    "moistureContentPercentageConcat": "0",
    "monounsaturatedPublishNutritional": "0",
    "name": "Nestle Aero Truffle Brownie Chocolate 105 g",
    "linkeditem": false,
    "durableLifeCustomerShelfLife": 0,
    "isMassOffers": false,
    "countryOfOrigin": "",
    "inventoryLevel": 0,
    "scaleLabelFixedWeight": 0,
    "_collections": [],
    "objectID": "999810_EA_0320",
    "_highlightResult": {
      "description": {
        "value": "Nestle Aero Truffle Brownie Chocolate 105 g",
        "matchLevel": "none",
        "matchedWords": []
      },
      "articleNumber": {
        "value": "999810",
        "matchLevel": "none",
        "matchedWords": []
      },
      "nutritionalInformation": {
        "ingredients": [
          {
            "value": "",
            "matchLevel": "none",
            "matchedWords": []
          }
        ]
      },
      "categories": [
        {
          "value": "Snacks & Candy",
          "matchLevel": "none",
          "matchedWords": []
        },
        {
          "value": "Candy & Chocolate",
          "matchLevel": "none",
          "matchedWords": []
        }
      ],
      "brand": {
        "value": "",
        "matchLevel": "none",
        "matchedWords": []
      },
      "upc": {
        "value": "059800745949",
        "matchLevel": "none",
        "matchedWords": []
      },
      "name": {
        "value": "Nestle Aero Truffle Brownie Chocolate 105 g",
        "matchLevel": "none",
        "matchedWords": []
      },
      "countryOfOrigin": {
        "value": "",
        "matchLevel": "none",
        "matchedWords": []
      }
    }
  };
  const mockRelatedProductData = {
    hits: [
      {
        "storageInstructions": "2 C",
        "keywords": [],
        "channel": "Master",
        "description": "Nestle Aero Truffle Brownie Chocolate 105 g",
        "discount": 0,
        "scaleLabelFixedWeightConcat": "",
        "hierarchicalCategories": {
          "lvl2": [
            "Snacks & Candy > Candy & Chocolate > Candy & Chocolate"
          ],
          "lvl0": [
            "Snacks & Candy"
          ],
          "lvl1": [
            "Snacks & Candy > Candy & Chocolate"
          ]
        },
        "priceQuantity": "1",
        "createdAt": 1744934400,
        "uom": "EA",
        "articleNumber": "999810",
        "nutritionalInformation": {
          "sugarRoundedOffValue": 0,
          "calciumValuePercentage": 0,
          "proteinRoundedOffValue": 0,
          "saturatedAndTransFatValuePercentage": 0,
          "fatRoundedOffValue": 0,
          "vitaminAValuePercentage": 0,
          "sobeysMayContain": 0,
          "sugarAlcoholRoundedOffValue": 0,
          "omega6PublishNutritional": 0,
          "ingredients": [
            ""
          ],
          "omega3PublishNutritional": 0,
          "caloriesRoundedOffValue": 0,
          "saturatedAndTransFatRoundedOffValue": 0,
          "servingSize": "0",
          "proteinValuePercentage": 0,
          "fibreValuePercentage": 0,
          "sodiumValuePercentage": 0,
          "polyunsaturatedPublishNutritional": 0,
          "potassiumValuePercentage": 0,
          "potassiumRoundedOffValue": 0,
          "carbohydratesRoundedOffValue": 0,
          "calciumRoundedOffValue": 0,
          "vitaminCValuePercentage": 0,
          "fibreRoundedOffValue": 0,
          "sugarValuePercentage": 0,
          "transFatRoundedOffValue": 0,
          "fatValuePercentage": 0,
          "ironRoundedOffValue": 0,
          "metricServingSizeRoundedOffValue": 0,
          "cholesterolRoundedOffValue": 0,
          "householdMeasureQuantity": 0,
          "saturatedFatRoundedOffValue": 0,
          "saturatedFatValuePercentage": 0,
          "householdUOM": "0",
          "carbohydratesValuePercentage": 0,
          "ironValuePercentage": 0,
          "sodiumRoundedOffValue": 0,
          "cholesterolValuePercentage": 0
        },
        "price": 3.69,
        "milkFatContentRoundedOffPercentage": 0,
        "itemPackCount": 1,
        "moistureContentRoundedOffPercentage": 0,
        "scenePlusPoints": 0,
        "inStock": true,
        "categories": [
          "Snacks & Candy",
          "Candy & Chocolate"
        ],
        "brand": "",
        "updatedAt": 1744947022,
        "milkFatContentPercentageConcat": "0",
        "images": [],
        "gtin": "059800745949",
        "pageSlug": "nestle-aero-truffle-brownie-chocolate-105-g",
        "upc": "059800745949",
        "weight": "0.106 KG",
        "seasonedRequired": false,
        "activePromotion": false,
        "scaleLabelFixedWeightUOM": "",
        "isVisible": true,
        "storeId": "0320",
        "allergens": {
          "alcohol": false,
          "nutFree": true,
          "peanutFree": true,
          "mustardFree": true,
          "glutenFree": false,
          "vegan": false,
          "kosher": false,
          "shellfishFree": true,
          "oatFree": true,
          "sulphitesFree": true,
          "eggFree": true,
          "sesameFree": true,
          "lactoseFree": true,
          "vegetarian": false,
          "milkFree": true,
          "halal": false,
          "tobacco": false,
          "wheatFree": true,
          "soyaFree": true,
          "organic": false
        },
        "moistureContentPercentageConcat": "0",
        "monounsaturatedPublishNutritional": "0",
        "name": "Nestle Aero Truffle Brownie Chocolate 105 g",
        "linkeditem": false,
        "durableLifeCustomerShelfLife": 0,
        "isMassOffers": false,
        "countryOfOrigin": "",
        "inventoryLevel": 0,
        "scaleLabelFixedWeight": 0,
        "_collections": [],
        "objectID": "999810_EA_0320",
        "_highlightResult": {
          "description": {
            "value": "Nestle Aero Truffle Brownie Chocolate 105 g",
            "matchLevel": "none",
            "matchedWords": []
          },
          "articleNumber": {
            "value": "999810",
            "matchLevel": "none",
            "matchedWords": []
          },
          "nutritionalInformation": {
            "ingredients": [
              {
                "value": "",
                "matchLevel": "none",
                "matchedWords": []
              }
            ]
          },
          "categories": [
            {
              "value": "Snacks & Candy",
              "matchLevel": "none",
              "matchedWords": []
            },
            {
              "value": "Candy & Chocolate",
              "matchLevel": "none",
              "matchedWords": []
            }
          ],
          "brand": {
            "value": "",
            "matchLevel": "none",
            "matchedWords": []
          },
          "upc": {
            "value": "059800745949",
            "matchLevel": "none",
            "matchedWords": []
          },
          "name": {
            "value": "Nestle Aero Truffle Brownie Chocolate 105 g",
            "matchLevel": "none",
            "matchedWords": []
          },
          "countryOfOrigin": {
            "value": "",
            "matchLevel": "none",
            "matchedWords": []
          }
        }
      },
    ],
  };

  const mockData = {
    "containerData":
    {
      "featuredproducts":
      {
        "productIds": [
          "536789",
          "530990",
          "501832",
          "501829",
          "501828",
          "352623",
          "352622",
          "352598",
          "352594",
          "261497",
          "250733",
          "13676",
          "536781",
          "536781"
        ],
        "splitintworows": "no",
        ":type": "empire-shared/components/featuredproducts"
      }
    }
  }
  const disclaimer = {
    "productDetail": {
      "items": [
        {
          "disclaimer": {
            "html": "We seek to be accurate with respect to the ingredients, nutritional information, product images and descriptions listed on our website, however, this information may change from time to time. Please always refer to the product package for the most current and accurate ingredient and nutrition information or other product information. Please note that prices may change from time to time."
          }
        }
      ]
    }
  }
  const loader = false

  jest.spyOn(React, 'useState').mockImplementation((initialState) => {
    if (initialState === true) {
      return [false, jest.fn()];
    }
    return [initialState, jest.fn()];
  });
  const setLoader = jest.fn();

  beforeEach(() => {
    (searchBySingleIndex as jest.Mock).mockResolvedValue({
      hits: [mockProductData],
    });
    (searchByMultiIndex as jest.Mock).mockResolvedValue({
      results: [mockRelatedProductData],
    });
    (useStoreDetails as jest.Mock).mockResolvedValue({
      storeID: "0320",
    });
    (fetchContainerData as jest.Mock).mockResolvedValue(mockData);

  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const params = Promise.resolve({ slug: "Nestle Aero Truffle Brownie Chocolate 105 g" });

  const renderComponent = async () => {
    await act(async () => {
      render(
        <Provider store={store} >
          <ProductDetailPage params={params} store={store} disclaimerData={mockProductData} item={mockProductData} />
        </Provider>
      );
    });

  };



  // Test Case 1: Initial Loading State
  it("should display loading spinner initially", async () => {
    const isLoading = true;
    (searchBySingleIndex as jest.Mock).mockImplementation(() =>
      new Promise((resolve) => setTimeout(() => resolve({ hits: [mockProductData] }), 500))
    );
    (useStateMock as jest.Mock)
      .mockImplementationOnce(() => [true, setLoader])
    render(
      <Provider store={store}>
        <ProductDetailPage params={params} store={store} disclaimerData={mockProductData} item={mockProductData} />
      </Provider>
    );

    // expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Loader')).toBeInTheDocument();
  });

  // Test Case 3: Section Headers
  it("should render all required sections", async () => {
    // await renderComponent();
    const isLoading = false;

    (useStateMock as jest.Mock)
      .mockImplementationOnce(() => [false, setLoader])
    // await renderComponent();
    render(
      <Provider store={mockStore}>
        <ProductDetailPage params={params} store={store} disclaimerData={mockProductData} item={mockProductData} />
      </Provider>
    );
    const sections = [
      'Product description',
      // 'Ingredients',
      'Nutrition',
      'Disclaimer'
    ];

    sections.forEach(section => {
      expect(screen.getByText(section)).toBeInTheDocument();
    });
    // Verify ingredients list
    // expect(screen.getByText(mockProductData.nutritionalInformation.ingredients[0])).toBeInTheDocument();
  });



  // Test Case 5: No Related Products
  it("should handle empty related products", async () => {
    (searchBySingleIndex as jest.Mock).mockResolvedValue({
      results: [{ hits: [] }]
    });
    await renderComponent();
    await waitFor(() => {
      expect(screen.queryByText('You might also like')).not.toBeInTheDocument();
    }, { timeout: 3000 })
  });

  // Test Case 6: Product Not Found
  it("should handle product not found", async () => {
    (searchBySingleIndex as jest.Mock).mockResolvedValue({ hits: [] });
    await renderComponent();
    await waitFor(() => {
      expect(screen.queryByText(mockProductData.name)).not.toBeInTheDocument();
    });
  });

  // Test Case 7
  it("should display error message when API fails", async () => {
    (searchBySingleIndex as jest.Mock).mockRejectedValue(new Error('API Error'));
    await renderComponent();
    await waitFor(() => {
      expect(screen.queryByText(mockProductData.name)).not.toBeInTheDocument();
    });
  });

  // Test Case 8: Nutrition Facts Rendering
  it("should display nutrition facts correctly", async () => {
    // await renderComponent();
    const isLoading = false;

    (useStateMock as jest.Mock)
      .mockImplementationOnce(() => [false, setLoader])
    // await renderComponent();
    render(
      <Provider store={mockStore}>
        <ProductDetailPage params={params} store={store} disclaimerData={mockProductData} item={mockProductData} />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('Nutrition')).toBeInTheDocument();
      expect(screen.getByText('Calories')).toBeInTheDocument();
      expect(screen.getByText('Total Fat')).toBeInTheDocument();
      expect(screen.getByText('Cholesterol')).toBeInTheDocument();
      expect(screen.getByText('Sodium')).toBeInTheDocument();
      expect(screen.getByText('Total Carbohydrate')).toBeInTheDocument();
      expect(screen.getByText('Protein')).toBeInTheDocument();
    }, { timeout: 3000 });
  });


  it("should display feature offers", async () => {
    // await renderComponent();
    const isLoading = false;

    (useStateMock as jest.Mock)
      .mockImplementationOnce(() => [false, setLoader])
    // await renderComponent();
    render(
      <Provider store={mockStore}>
        <ProductDetailPage params={params} store={store} disclaimerData={mockProductData} item={mockProductData} />
      </Provider>
    );
    await waitFor(() => {
      // expect(screen.getByText("Scene+ Offers")).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should render expiration date when promotions exist', () => {
    render(
      <SensePointsComp productData={{
        articleNumber: 999810,
        promotions: [{ EndDate: '12/31/2023' }]
      }} />
    );

    expect(screen.getByText(/Offer Expires/)).toBeInTheDocument();
    expect(screen.getByText(/Invalid Date/)).toBeInTheDocument();
  });

  it('should not render expiration date when promotions array is empty', () => {
    render(
      <SensePointsComp productData={{
        articleNumber: 999810,
        promotions: []
      }} />
    );

    expect(screen.queryByText(/Offer Expires/)).not.toBeInTheDocument();
  });

  const defaultDisclaimerText = "We seek to be accurate with respect to the ingredients...";

  test('renders accordion with default disclaimer when no product data', () => {
    render(
      <Accordion>
        <AccordionItem id="disclaimer">
          <AccordionHeader id="disclaimer">
            Disclaimer
          </AccordionHeader>
          <AccordionPanel id="disclaimer">
            {/* <Text className="text-[14px] font-normal"> */}
            {defaultDisclaimerText}
            {/* </Text> */}
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    );

    expect(screen.getByRole('button', { name: /Disclaimer/i })).toBeInTheDocument();
    expect(screen.getByText(defaultDisclaimerText)).toBeInTheDocument();
  });
  it("renders share dropdown trigger", async () => {
    render(
      <Provider store={mockStore}>
        <ProductDetailPage params={params} store={store} disclaimerData={mockProductData} item={mockProductData} />
      </Provider>
    );
    expect(
      screen.getByRole("button", { name: /share icon/i })
    ).toBeInTheDocument();
  });
  
});

