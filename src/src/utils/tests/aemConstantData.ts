export const MockData = {
aemData: {
    chooseRecipeList: "Choose Recipe List",
    chooseNewList: "Create New List",
    favoriteToolTip:
      "Favourites is a default recipe list. All recipes added to any list, are also added to Favourites.",
    cancel: "Cancel",
    save: "Save",
    default: "Default",
    recipeEmptyListMessage:
      "This recipe list is empty. You can add new recipes now or save it as it is.",
    myRecipeList: "My Recipe List",
    addToShoppingList: "Add to Shopping List",
    delete: "Delete",
    saveRecipeList: "Save Recipe List",
    searchRecipes: "Search Recipes",
    browseRecipes: "Browse Recipes",
    deleteTitle: "Are you sure to delete this recipe list?",
    sureMessage: "Yes, I'm sure",
    mergeTitle: "Are you sure to Merge these recipe list?",
    closeTitle: "If you close this window, your progress will be lost.",
    closeMessage: "Make sure to save before exiting!",
    closeAnyway: "Close Anyway",
    recipeDeleteTitle: "Are you sure to delete this recipes from the list?",
    viewListTitle: "View List",
    nameRecipeListTitle: "Name Recipe List",
    addRecipeTitle: "Add Recipe",
    createNewRecipeListTitle: "Create New Recipe List",
    placeholderText: "Type here...",
    searchRecipesTitle: "Search",
    addRecipesToList: "Add recipe(s) to list",
    loginButton: "Login / Register",
    myRecipeListTitle: "My Recipes List",
    deleteRecipe: "Delete Recipe",
    addToFavourite: "Add to favourite",
    removeFromFavourite: "Remove from favourite",
    login: "Login",
    favourites: "Favourites",
    merge: "Merge",
    addIngredientsToList: "Add Ingredients to list",
    loginHeaderTitle: "Login to access your personalized recipes",
    loginPoints: [
      "Save and organize your recipes",
      "Get personalized recommendations",
      "Sync across devices",
    ],
    loginBodyTitle: "Why Login?",
    viewMealPlan: "View Meal Plan",
    addToMealPlan: "Add to Meal Plan",
    savingText: "Saving...",
  },
  successAndErrorMessages: {
    loginMessage:
      'Heads up! Your "Add to Favorite" and "Add to List" actions will not be saved unless you are signed in.',
    recipeSuccessfulAdd: "Your recipe was successfully added to list(s)",
    recipeSuccessfulRemoval: "Your recipe was successfully removed to lists",
    listNameExist: "List name already exists",
    recipeListMerge: "Recipe Lists merged successfully",
    recipeDeleted: "Recipes have been deleted successfully",
    recipeListDeleted: "Recipe list has been deleted successfully",
    recipeListUpdate: "Your recipe list was updated successfully",
    recipeListCreate: "Your recipe list has been created successfully",
    initialSpaceError: "Initial spaces are not allowed.",
    beginErrorMessage:
      "The name must not begin with an underscore (_) or hyphen (-).",
    endErrorMessage: "The name must not end with an underscore (_) or hyphen (",
    listNameEmptyMessage: "List name cannot be empty.",
    listNameMinChar: "List name must be of minimum 3 characters.",
    listNameMaxChar: "List name must be of maximum 20 characters.",
    specialCharNotAllowed: "Special characters are not allowed.",
    recipeListAlreadyExist: "Recipe list name already exists",
    AemRecipeModelData:"Favourite"
  },
  aemDetail: {
    addToMealPlan: "Add to Meal Plan",
    addToShoppingList: "Add to Shopping List",
    directions: "Directions",
    imperial: "Imperial",
    ingredients: "Ingredients",
    level: "Level",
    matric: "Matric",
    measuringUnit: "Measuring Unit",
    rating: "Rating",
    saveToMyRecipeList: "Save Recipe",
    serving: "Serving",
    shareToFriends: "Share to Friends",
    totalTime: "Total Time",
    trustedImage: null, // Keeping as null since it was null in your original data
    recipePromiseImage: "", // Assuming it should be an empty string
    totalTimeImage: "", // Assuming empty string is correct
    servingImage: "", // Assuming empty string is correct
    levelImage: "", // Assuming empty string is correct
    youMayAlsoLike: "You may also like", // Added the missing property
  },
};

export const MockSelectDeleteList = [
  {
    id: "70022",
    list_name: "saasd",
    recipes: [
      {
        recipe_id: "115821",
      },
      {
        recipe_id: "115908",
      },
    ],
  },
  {
    id: "70021",
    list_name: "asdfg",
    recipes: [
      {
        recipe_id: "109134",
      },
      {
        recipe_id: "115896",
      },
      {
        recipe_id: "115821",
      },
      {
        recipe_id: "123677",
      },
      {
        recipe_id: "123110",
      },
    ],
  },
];

export const MockFavCardData = {
  favourite: {
    id: "1",
    list_name: "Favourites",
    recipes: [
      {
        recipe_id: "54355",
      },
      {
        recipe_id: "115866",
      },
      {
        recipe_id: "95356",
      },
      {
        recipe_id: "115874",
      },
      {
        recipe_id: "115864",
      },
      {
        recipe_id: "109160",
      },
      {
        recipe_id: "109158",
      },
      {
        recipe_id: "112891",
      },
      {
        recipe_id: "58722",
      },
      {
        recipe_id: "97196",
      },
    ],
  },
  selectedRecipeList: {
    id: null,
  },
};



export const MockLists = `/* {"response":{"data":[{"id":"10217","list_name":"saasd (2)","recipes":[]},{"id":"10219","list_name":"list2","recipes":[{"recipe_id":"56869"}]}]}} */`;



export const mockAlgoliaSlice = {
  "popularItems": {
      "products": {
          "exhaustive": {
              "nbHits": true,
              "typo": true
          },
          "exhaustiveNbHits": true,
          "exhaustiveTypo": true,
          "hits": [
              {
                  "_collections": [],
                  "_highlightResult": {
                      "articleNumber": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "574322"
                      },
                      "brand": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "PIM Brandtest11479"
                      },
                      "categories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Pantry"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Easy Prep Meals & Sides"
                          }
                      ],
                      "countryOfOrigin": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Minute Rice Ready To Serve Basmati Rice 2 x 125 g"
                      },
                      "name": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Minute Rice Ready To Serve Basmati Rice 2 x 125 g"
                      },
                      "nutritionalInformation": {
                          "ingredients": [
                              {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "WATER, BASMATI RICE, SUNFLOWER OIL, SEA SALT, SUNFLOWER LECITHIN (EMULSIFIER)."
                              }
                          ]
                      },
                      "upc": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "059100008614"
                      }
                  },
                  "_score": 83.97,
                  "activePromotion": false,
                  "allergens": {
                      "alcohol": false,
                      "eggFree": false,
                      "glutenFree": false,
                      "halal": false,
                      "kosher": false,
                      "lactoseFree": false,
                      "milkFree": false,
                      "mustardFree": false,
                      "nutFree": false,
                      "oatFree": false,
                      "organic": false,
                      "peanutFree": false,
                      "sesameFree": false,
                      "shellfishFree": false,
                      "soyaFree": false,
                      "sulphitesFree": false,
                      "tobacco": false,
                      "vegan": false,
                      "vegetarian": false,
                      "wheatFree": false
                  },
                  "articleNumber": "574322",
                  "brand": "PIM Brandtest11479",
                  "categories": [
                      "Pantry",
                      "Easy Prep Meals & Sides"
                  ],
                  "channel": "Voila",
                  "countryOfOrigin": "",
                  "createdAt": 1744934400,
                  "description": "Minute Rice Ready To Serve Basmati Rice 2 x 125 g",
                  "discount": 0,
                  "durableLifeCustomerShelfLife": 0,
                  "gtin": "059100008614",
                  "hierarchicalCategories": {
                      "lvl0": [
                          "Pantry"
                      ],
                      "lvl1": [
                          "Pantry > Easy Prep Meals & Sides"
                      ],
                      "lvl2": []
                  },
                  "images": [],
                  "inStock": true,
                  "inventoryLevel": 0,
                  "isMassOffers": false,
                  "isVisible": true,
                  "itemPackCount": 2,
                  "keywords": [],
                  "linkeditem": false,
                  "milkFatContentPercentageConcat": "0",
                  "milkFatContentRoundedOffPercentage": 0,
                  "moistureContentPercentageConcat": "0",
                  "moistureContentRoundedOffPercentage": 0,
                  "monounsaturatedPublishNutritional": "0",
                  "name": "Minute Rice Ready To Serve Basmati Rice 2 x 125 g",
                  "nutritionalInformation": {
                      "calciumRoundedOffValue": 0,
                      "calciumValuePercentage": 0,
                      "caloriesRoundedOffValue": 0,
                      "carbohydratesRoundedOffValue": 0,
                      "carbohydratesValuePercentage": 0,
                      "cholesterolRoundedOffValue": 0,
                      "cholesterolValuePercentage": 0,
                      "fatRoundedOffValue": 0,
                      "fatValuePercentage": 0,
                      "fibreRoundedOffValue": 0,
                      "fibreValuePercentage": 0,
                      "householdMeasureQuantity": 0,
                      "householdUOM": "0",
                      "ingredients": [
                          "WATER, BASMATI RICE, SUNFLOWER OIL, SEA SALT, SUNFLOWER LECITHIN (EMULSIFIER)."
                      ],
                      "ironRoundedOffValue": 0,
                      "ironValuePercentage": 0,
                      "metricServingSizeRoundedOffValue": 0,
                      "omega3PublishNutritional": 0,
                      "omega6PublishNutritional": 0,
                      "polyunsaturatedPublishNutritional": 0,
                      "potassiumRoundedOffValue": 0,
                      "potassiumValuePercentage": 0,
                      "proteinRoundedOffValue": 0,
                      "proteinValuePercentage": 0,
                      "saturatedAndTransFatRoundedOffValue": 0,
                      "saturatedAndTransFatValuePercentage": 0,
                      "saturatedFatRoundedOffValue": 0,
                      "saturatedFatValuePercentage": 3,
                      "servingSize": "125",
                      "servingUOM": "g",
                      "sobeysMayContain": 0,
                      "sodiumRoundedOffValue": 0,
                      "sodiumValuePercentage": 0,
                      "sugarAlcoholRoundedOffValue": 0,
                      "sugarRoundedOffValue": 0,
                      "sugarValuePercentage": 0,
                      "transFatRoundedOffValue": 0,
                      "vitaminAValuePercentage": 0,
                      "vitaminCValuePercentage": 0
                  },
                  "objectID": "574322_EA_0100",
                  "pageSlug": "minute-rice-ready-to-serve-basmati-rice-2-x-125-g",
                  "price": 3.79,
                  "priceQuantity": "1",
                  "scaleLabelFixedWeight": 0,
                  "scaleLabelFixedWeightConcat": "",
                  "scaleLabelFixedWeightUOM": "",
                  "scenePlusPoints": 0,
                  "seasonedRequired": false,
                  "storageInstructions": "2 C",
                  "storeId": "0100",
                  "uom": "EA",
                  "upc": "059100008614",
                  "updatedAt": 1744945841,
                  "weight": "0.294 KG"
              },
              {
                  "_collections": [],
                  "_highlightResult": {
                      "articleNumber": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "806488"
                      },
                      "brand": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Ben's Original"
                      },
                      "categories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Pantry"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Easy Prep Meals & Sides"
                          }
                      ],
                      "countryOfOrigin": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Ben's Original Fast And Fancy Country Chicken Rice 132 g"
                      },
                      "name": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Ben's Original Fast And Fancy Country Chicken Rice 132 g"
                      },
                      "nutritionalInformation": {
                          "ingredients": [
                              {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": ""
                              }
                          ]
                      },
                      "upc": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "058496459727"
                      }
                  },
                  "_score": 83.37,
                  "activePromotion": false,
                  "allergens": {
                      "alcohol": false,
                      "eggFree": true,
                      "glutenFree": false,
                      "halal": false,
                      "kosher": false,
                      "lactoseFree": true,
                      "milkFree": true,
                      "mustardFree": true,
                      "nutFree": true,
                      "oatFree": true,
                      "organic": false,
                      "peanutFree": true,
                      "sesameFree": true,
                      "shellfishFree": true,
                      "soyaFree": true,
                      "sulphitesFree": true,
                      "tobacco": false,
                      "vegan": false,
                      "vegetarian": false,
                      "wheatFree": true
                  },
                  "articleNumber": "806488",
                  "brand": "Ben's Original",
                  "categories": [
                      "Pantry",
                      "Easy Prep Meals & Sides"
                  ],
                  "channel": "Master",
                  "countryOfOrigin": "",
                  "createdAt": 1744934400,
                  "description": "Ben's Original Fast And Fancy Country Chicken Rice 132 g",
                  "discount": 0,
                  "durableLifeCustomerShelfLife": 0,
                  "gtin": "00058496459727",
                  "hierarchicalCategories": {
                      "lvl0": [
                          "Pantry"
                      ],
                      "lvl1": [
                          "Pantry > Easy Prep Meals & Sides"
                      ],
                      "lvl2": []
                  },
                  "images": [],
                  "inStock": true,
                  "inventoryLevel": 0,
                  "isMassOffers": false,
                  "isVisible": true,
                  "itemPackCount": 1,
                  "keywords": [],
                  "linkeditem": false,
                  "milkFatContentPercentageConcat": "0",
                  "milkFatContentRoundedOffPercentage": 0,
                  "moistureContentPercentageConcat": "0",
                  "moistureContentRoundedOffPercentage": 0,
                  "monounsaturatedPublishNutritional": "0",
                  "name": "Ben's Original Fast And Fancy Country Chicken Rice 132 g",
                  "nutritionalInformation": {
                      "calciumRoundedOffValue": 0,
                      "calciumValuePercentage": 0,
                      "caloriesRoundedOffValue": 0,
                      "carbohydratesRoundedOffValue": 0,
                      "carbohydratesValuePercentage": 0,
                      "cholesterolRoundedOffValue": 0,
                      "cholesterolValuePercentage": 0,
                      "fatRoundedOffValue": 0,
                      "fatValuePercentage": 0,
                      "fibreRoundedOffValue": 0,
                      "fibreValuePercentage": 0,
                      "householdMeasureQuantity": 0,
                      "householdUOM": "0",
                      "ingredients": [
                          ""
                      ],
                      "ironRoundedOffValue": 0,
                      "ironValuePercentage": 0,
                      "metricServingSizeRoundedOffValue": 0,
                      "omega3PublishNutritional": 0,
                      "omega6PublishNutritional": 0,
                      "polyunsaturatedPublishNutritional": 0,
                      "potassiumRoundedOffValue": 0,
                      "potassiumValuePercentage": 0,
                      "proteinRoundedOffValue": 0,
                      "proteinValuePercentage": 0,
                      "saturatedAndTransFatRoundedOffValue": 0,
                      "saturatedAndTransFatValuePercentage": 0,
                      "saturatedFatRoundedOffValue": 0,
                      "saturatedFatValuePercentage": 0,
                      "servingSize": "0",
                      "sobeysMayContain": 0,
                      "sodiumRoundedOffValue": 0,
                      "sodiumValuePercentage": 0,
                      "sugarAlcoholRoundedOffValue": 0,
                      "sugarRoundedOffValue": 0,
                      "sugarValuePercentage": 0,
                      "transFatRoundedOffValue": 0,
                      "vitaminAValuePercentage": 0,
                      "vitaminCValuePercentage": 0
                  },
                  "objectID": "806488_EA_0100",
                  "pageSlug": "ben-s-original-fast-and-fancy-country-chicken-rice-132-g",
                  "price": 2.79,
                  "priceQuantity": "1",
                  "scaleLabelFixedWeight": 0,
                  "scaleLabelFixedWeightConcat": "",
                  "scaleLabelFixedWeightUOM": "",
                  "scenePlusPoints": 0,
                  "seasonedRequired": false,
                  "storageInstructions": "13 C",
                  "storeId": "0100",
                  "uom": "EA",
                  "upc": "058496459727",
                  "updatedAt": 1744945636,
                  "weight": "0.138 KG"
              },
              {
                  "_collections": [],
                  "_highlightResult": {
                      "articleNumber": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "754492"
                      },
                      "brand": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Tilda"
                      },
                      "countryOfOrigin": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Tilda Basmati Chili & Lime Rice 250 g"
                      },
                      "name": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Tilda Basmati Chili & Lime Rice 250 g"
                      },
                      "nutritionalInformation": {
                          "ingredients": [
                              {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "STEAMED BASMATI RICE, TOMATOES,  SUNFLOWER OIL, SWEET CHILI PASTE (SUGAR, WATER, ONIONS, RED CHILI, GARLIC, SUNFLOWER OIL, SALT, SPICES, RED PEPPERS, LEMON JUICE EXTRACT, RICE FLOUR, PAPRIKA EXTRACT), HONEY, RED CHILI, SALT, LIME ZEST, GINGER, LEMONGRASS, SUGAR, KAFFIR LIME LEAVES, PAPRIKA EXTRACT, FLAVOURS, YEAST EXTRACT, GARLIC."
                              }
                          ]
                      },
                      "upc": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "725299930844"
                      }
                  },
                  "_score": 83.37,
                  "activePromotion": false,
                  "allergens": {
                      "alcohol": false,
                      "eggFree": false,
                      "glutenFree": false,
                      "halal": false,
                      "kosher": false,
                      "lactoseFree": false,
                      "milkFree": false,
                      "mustardFree": false,
                      "nutFree": false,
                      "oatFree": false,
                      "organic": false,
                      "peanutFree": false,
                      "sesameFree": false,
                      "shellfishFree": false,
                      "soyaFree": false,
                      "sulphitesFree": false,
                      "tobacco": false,
                      "vegan": false,
                      "vegetarian": false,
                      "wheatFree": false
                  },
                  "articleNumber": "754492",
                  "brand": "Tilda",
                  "categories": [],
                  "channel": "Master",
                  "countryOfOrigin": "",
                  "createdAt": 1744934400,
                  "description": "Tilda Basmati Chili & Lime Rice 250 g",
                  "discount": 0,
                  "durableLifeCustomerShelfLife": 0,
                  "gtin": "00725299930844",
                  "hierarchicalCategories": {
                      "lvl0": [],
                      "lvl1": [],
                      "lvl2": []
                  },
                  "images": [],
                  "inStock": true,
                  "inventoryLevel": 0,
                  "isMassOffers": false,
                  "isVisible": true,
                  "itemPackCount": 1,
                  "keywords": [],
                  "linkeditem": false,
                  "milkFatContentPercentageConcat": "0",
                  "milkFatContentRoundedOffPercentage": 0,
                  "moistureContentPercentageConcat": "0",
                  "moistureContentRoundedOffPercentage": 0,
                  "monounsaturatedPublishNutritional": "0",
                  "name": "Tilda Basmati Chili & Lime Rice 250 g",
                  "nutritionalInformation": {
                      "calciumRoundedOffValue": 0,
                      "calciumValuePercentage": 0,
                      "caloriesRoundedOffValue": 0,
                      "carbohydratesRoundedOffValue": 0,
                      "carbohydratesValuePercentage": 0,
                      "cholesterolRoundedOffValue": 0,
                      "cholesterolValuePercentage": 0,
                      "fatRoundedOffValue": 0,
                      "fatValuePercentage": 0,
                      "fibreRoundedOffValue": 0,
                      "fibreValuePercentage": 0,
                      "householdMeasureQuantity": 0,
                      "householdUOM": "0",
                      "ingredients": [
                          "STEAMED BASMATI RICE, TOMATOES,  SUNFLOWER OIL, SWEET CHILI PASTE (SUGAR, WATER, ONIONS, RED CHILI, GARLIC, SUNFLOWER OIL, SALT, SPICES, RED PEPPERS, LEMON JUICE EXTRACT, RICE FLOUR, PAPRIKA EXTRACT), HONEY, RED CHILI, SALT, LIME ZEST, GINGER, LEMONGRASS, SUGAR, KAFFIR LIME LEAVES, PAPRIKA EXTRACT, FLAVOURS, YEAST EXTRACT, GARLIC."
                      ],
                      "ironRoundedOffValue": 0,
                      "ironValuePercentage": 0,
                      "metricServingSizeRoundedOffValue": 0,
                      "omega3PublishNutritional": 0,
                      "omega6PublishNutritional": 0,
                      "polyunsaturatedPublishNutritional": 0,
                      "potassiumRoundedOffValue": 0,
                      "potassiumValuePercentage": 0,
                      "proteinRoundedOffValue": 0,
                      "proteinValuePercentage": 0,
                      "saturatedAndTransFatRoundedOffValue": 0,
                      "saturatedAndTransFatValuePercentage": 0,
                      "saturatedFatRoundedOffValue": 0,
                      "saturatedFatValuePercentage": 5,
                      "servingSize": "125",
                      "servingUOM": "g",
                      "sobeysMayContain": 0,
                      "sodiumRoundedOffValue": 0,
                      "sodiumValuePercentage": 0,
                      "sugarAlcoholRoundedOffValue": 0,
                      "sugarRoundedOffValue": 0,
                      "sugarValuePercentage": 0,
                      "transFatRoundedOffValue": 0,
                      "vitaminAValuePercentage": 0,
                      "vitaminCValuePercentage": 0
                  },
                  "objectID": "754492_EA_0100",
                  "pageSlug": "tilda-basmati-chili---lime-rice-250-g",
                  "price": 3.99,
                  "priceQuantity": "1",
                  "scaleLabelFixedWeight": 0,
                  "scaleLabelFixedWeightConcat": "",
                  "scaleLabelFixedWeightUOM": "",
                  "scenePlusPoints": 0,
                  "seasonedRequired": false,
                  "storageInstructions": "2 C",
                  "storeId": "0100",
                  "uom": "EA",
                  "upc": "725299930844",
                  "updatedAt": 1744948837,
                  "weight": "0.27 KG"
              },
              {
                  "_collections": [],
                  "_highlightResult": {
                      "articleNumber": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "484129"
                      },
                      "brand": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "PIM Brandtest17793"
                      },
                      "categories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "DXP_PIMBulk_Update"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Pantry"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Spreads, Syrup & Honey"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Nut & Seed Spreads"
                          }
                      ],
                      "countryOfOrigin": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "name": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Compliments Naturally Simple 100% Natural Smooth Peanut Butter 500 g"
                      },
                      "nutritionalInformation": {
                          "ingredients": [
                              {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": ""
                              }
                          ]
                      },
                      "promotions": [
                          {
                              "promotionDescription": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Save $1.00"
                              }
                          }
                      ],
                      "upc": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "055742539462"
                      }
                  },
                  "_score": 83.37,
                  "activePromotion": false,
                  "allergens": {
                      "alcohol": false,
                      "eggFree": false,
                      "glutenFree": false,
                      "halal": false,
                      "kosher": false,
                      "lactoseFree": false,
                      "milkFree": false,
                      "mustardFree": false,
                      "nutFree": false,
                      "oatFree": false,
                      "organic": false,
                      "peanutFree": false,
                      "sesameFree": false,
                      "shellfishFree": false,
                      "soyaFree": false,
                      "sulphitesFree": false,
                      "tobacco": false,
                      "vegan": false,
                      "vegetarian": false,
                      "wheatFree": false
                  },
                  "articleNumber": "484129",
                  "brand": "PIM Brandtest17793",
                  "categories": [
                      "DXP_PIMBulk_Update",
                      "Pantry",
                      "Spreads, Syrup & Honey",
                      "Nut & Seed Spreads"
                  ],
                  "channel": "Voila",
                  "countryOfOrigin": "",
                  "createdAt": 1747872000,
                  "description": "",
                  "discount": 0,
                  "discountType": "",
                  "durableLifeCustomerShelfLife": "",
                  "gtin": "055742539462",
                  "hierarchicalCategories": {
                      "lvl0": [
                          "DXP_PIMBulk_Update",
                          "Pantry"
                      ],
                      "lvl1": [
                          "Pantry > Spreads, Syrup & Honey"
                      ],
                      "lvl2": [
                          "Pantry > Spreads, Syrup & Honey > Nut & Seed Spreads"
                      ]
                  },
                  "images": [],
                  "inStock": true,
                  "inventoryLevel": 0,
                  "isMassOffers": false,
                  "isVisible": true,
                  "itemPackCount": 1,
                  "keywords": [],
                  "linkeditem": false,
                  "milkFatContentPercentageConcat": "",
                  "milkFatContentRoundedOffPercentage": "",
                  "moistureContentPercentageConcat": "",
                  "moistureContentRoundedOffPercentage": "",
                  "monounsaturatedPublishNutritional": "",
                  "name": "Compliments Naturally Simple 100% Natural Smooth Peanut Butter 500 g",
                  "nutritionalInformation": {
                      "calciumRoundedOffValue": "",
                      "calciumValuePercentage": "",
                      "caloriesRoundedOffValue": 5,
                      "carbohydratesRoundedOffValue": "",
                      "carbohydratesValuePercentage": "",
                      "cholesterolRoundedOffValue": "",
                      "cholesterolValuePercentage": "",
                      "fatRoundedOffValue": "",
                      "fatValuePercentage": "",
                      "fibreRoundedOffValue": 1,
                      "fibreValuePercentage": 4,
                      "householdMeasureQuantity": "",
                      "householdUOM": "",
                      "ingredients": [
                          ""
                      ],
                      "ironRoundedOffValue": "",
                      "ironValuePercentage": "",
                      "metricServingSizeRoundedOffValue": "",
                      "omega3PublishNutritional": 6,
                      "omega6PublishNutritional": 6,
                      "polyunsaturatedPublishNutritional": "",
                      "potassiumRoundedOffValue": "",
                      "potassiumValuePercentage": "",
                      "proteinRoundedOffValue": 6,
                      "proteinValuePercentage": "",
                      "saturatedAndTransFatRoundedOffValue": "",
                      "saturatedAndTransFatValuePercentage": "",
                      "saturatedFatRoundedOffValue": "",
                      "saturatedFatValuePercentage": "",
                      "servingSize": "",
                      "servingUOM": "g",
                      "sobeysMayContain": "",
                      "sodiumRoundedOffValue": "",
                      "sodiumValuePercentage": "",
                      "sugarAlcoholRoundedOffValue": "",
                      "sugarRoundedOffValue": 1,
                      "sugarValuePercentage": 1,
                      "transFatRoundedOffValue": "",
                      "vitaminAValuePercentage": 0,
                      "vitaminCValuePercentage": 0
                  },
                  "objectID": "484129_EA_0100",
                  "pageSlug": "compliments-naturally-simple-100--natural-smooth-peanut-butter-500-g",
                  "price": 3.79,
                  "priceQuantity": "1",
                  "promotions": [
                      {
                          "activeStatusCode": "A",
                          "correlationId": "1f9846958a2340e5a52138b7ec2ea75f",
                          "couponLimit": "",
                          "currencyCode": "CAD",
                          "distributionChannel": "CMA",
                          "endDate": 1753919999,
                          "file_timestamp": 1749998206,
                          "id": "CMA_0100_6896880",
                          "lastModifiedDateTime": 1750041074,
                          "loadToCardFlag": "N",
                          "nationalBannerCode": "005",
                          "posOfferID": "",
                          "posType": "ACS",
                          "priority": 1,
                          "promotionComplianceFlag": true,
                          "promotionCondition": [
                              {
                                  "breakpointFlag": "",
                                  "conditionLevel": "",
                                  "conditionNumber": "",
                                  "conditionShortDesc": "",
                                  "conditionType": "",
                                  "fieldsUsed": "",
                                  "items": [],
                                  "value1Value20": [
                                      {
                                          "value_1": "",
                                          "value_10": "",
                                          "value_11": "",
                                          "value_12": "",
                                          "value_13": "",
                                          "value_14": "",
                                          "value_15": "",
                                          "value_16": "",
                                          "value_17": "",
                                          "value_18": "",
                                          "value_19": "",
                                          "value_2": "",
                                          "value_20": "",
                                          "value_3": "",
                                          "value_4": "",
                                          "value_5": "",
                                          "value_6": "",
                                          "value_7": "",
                                          "value_8": "",
                                          "value_9": ""
                                      }
                                  ]
                              }
                          ],
                          "promotionDescription": "Save $1.00",
                          "promotionDescriptionFrench": "Économisez 1.00$",
                          "promotionNumber": 6896880,
                          "promotionPlanner": "Y",
                          "promotionReward": [
                              {
                                  "applyTo": 1,
                                  "items": [
                                      {
                                          "articleNumber": "273816",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150004470"
                                      },
                                      {
                                          "articleNumber": "272405",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150002584"
                                      },
                                      {
                                          "articleNumber": "484126",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5574253930"
                                      },
                                      {
                                          "articleNumber": "23284",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150002583"
                                      },
                                      {
                                          "articleNumber": "273809",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150004471"
                                      },
                                      {
                                          "articleNumber": "272406",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150002581"
                                      },
                                      {
                                          "articleNumber": "272407",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150002580"
                                      },
                                      {
                                          "articleNumber": "22946",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150009002"
                                      },
                                      {
                                          "articleNumber": "708328",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5574254729"
                                      },
                                      {
                                          "articleNumber": "484125",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5574253888"
                                      },
                                      {
                                          "articleNumber": "506623",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5574234827"
                                      },
                                      {
                                          "articleNumber": "273815",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150004019"
                                      },
                                      {
                                          "articleNumber": "484129",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5574253946"
                                      },
                                      {
                                          "articleNumber": "99966",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150004474"
                                      },
                                      {
                                          "articleNumber": "273810",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150004472"
                                      },
                                      {
                                          "articleNumber": "506639",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5574235050"
                                      },
                                      {
                                          "articleNumber": "272408",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150004473"
                                      },
                                      {
                                          "articleNumber": "23260",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150009001"
                                      },
                                      {
                                          "articleNumber": "268037",
                                          "baseUOM": "EA",
                                          "universalProductCode": "5150002582"
                                      }
                                  ],
                                  "membershipLevelText": "NNNNNNNNNNNNNNNN",
                                  "rewardLevel": 0,
                                  "rewardNumber": 1,
                                  "rewardShortDesc": "AMT OFF",
                                  "rewardTrigger": 1,
                                  "rewardType": 1,
                                  "rewardTypeCode": 1,
                                  "value1Value20": [
                                      {
                                          "value_1": "100.00",
                                          "value_10": "",
                                          "value_11": "",
                                          "value_12": "",
                                          "value_13": "",
                                          "value_14": "",
                                          "value_15": "",
                                          "value_16": "",
                                          "value_17": "",
                                          "value_18": "",
                                          "value_19": "",
                                          "value_2": "",
                                          "value_20": "",
                                          "value_3": "",
                                          "value_4": "",
                                          "value_5": "",
                                          "value_6": "",
                                          "value_7": "",
                                          "value_8": "",
                                          "value_9": ""
                                      }
                                  ]
                              }
                          ],
                          "regionCode": "ams",
                          "salesOrganization": "CMA",
                          "source": "CMA",
                          "startDate": 1753315200,
                          "storeNumber": "0100",
                          "trans_Cd": "A"
                      }
                  ],
                  "scaleLabelFixedWeight": "",
                  "scaleLabelFixedWeightConcat": "",
                  "scaleLabelFixedWeightUOM": "",
                  "scenePlusPoints": 0,
                  "seasonedRequired": false,
                  "storageInstructions": "13 C - 28 C",
                  "storeId": "0100",
                  "uom": "EA",
                  "upc": "055742539462",
                  "updatedAt": 1747923371,
                  "weight": "0.533 KG"
              },
              {
                  "_collections": [],
                  "_highlightResult": {
                      "articleNumber": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "334097"
                      },
                      "brand": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Dempster's"
                      },
                      "categories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Bread & bakery"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Buns & Dinner Rolls"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Hamburger Buns"
                          }
                      ],
                      "countryOfOrigin": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Dempster's Signature The Classic Sausage 6s Buns 432 g"
                      },
                      "name": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Dempster's Deluxe 6 Pack Hot Dog Buns 432 g"
                      },
                      "nutritionalInformation": {
                          "ingredients": [
                              {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Enriched wheat flour, Water, Yeast*, Sugar, Vegetable oil (canola or soybean), Sesame seeds, Wheat gluten*, Salt, Vinegar*, Calcium propionate, Soybean lecithin, Sorbic acid. *Order may change."
                              }
                          ]
                      },
                      "upc": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "068721300144"
                      }
                  },
                  "_score": 83.37,
                  "activePromotion": false,
                  "allergens": {
                      "alcohol": false,
                      "eggFree": false,
                      "glutenFree": false,
                      "halal": false,
                      "kosher": false,
                      "lactoseFree": false,
                      "milkFree": false,
                      "mustardFree": false,
                      "nutFree": false,
                      "oatFree": false,
                      "organic": false,
                      "peanutFree": false,
                      "sesameFree": false,
                      "shellfishFree": false,
                      "soyaFree": false,
                      "sulphitesFree": false,
                      "tobacco": false,
                      "vegan": false,
                      "vegetarian": false,
                      "wheatFree": false
                  },
                  "articleNumber": "334097",
                  "brand": "Dempster's",
                  "categories": [
                      "Bread & bakery",
                      "Buns & Dinner Rolls",
                      "Hamburger Buns"
                  ],
                  "channel": "Master",
                  "countryOfOrigin": "",
                  "createdAt": 1744934400,
                  "description": "Dempster's Signature The Classic Sausage 6s Buns 432 g",
                  "discount": 0,
                  "durableLifeCustomerShelfLife": 0,
                  "gtin": "068721300144",
                  "hierarchicalCategories": {
                      "lvl0": [
                          "Bread & bakery"
                      ],
                      "lvl1": [
                          "Bread & bakery > Buns & Dinner Rolls"
                      ],
                      "lvl2": [
                          "Bread & bakery > Buns & Dinner Rolls > Hamburger Buns"
                      ]
                  },
                  "images": [],
                  "inStock": true,
                  "inventoryLevel": 0,
                  "isMassOffers": false,
                  "isVisible": true,
                  "itemPackCount": 1,
                  "keywords": [],
                  "linkeditem": false,
                  "milkFatContentPercentageConcat": "0",
                  "milkFatContentRoundedOffPercentage": 0,
                  "moistureContentPercentageConcat": "0",
                  "moistureContentRoundedOffPercentage": 0,
                  "monounsaturatedPublishNutritional": "0",
                  "name": "Dempster's Deluxe 6 Pack Hot Dog Buns 432 g",
                  "nutritionalInformation": {
                      "calciumRoundedOffValue": 0,
                      "calciumValuePercentage": 0,
                      "caloriesRoundedOffValue": 190,
                      "carbohydratesRoundedOffValue": 0,
                      "carbohydratesValuePercentage": 0,
                      "cholesterolRoundedOffValue": 0,
                      "cholesterolValuePercentage": 0,
                      "fatRoundedOffValue": 3,
                      "fatValuePercentage": 4,
                      "fibreRoundedOffValue": 1,
                      "fibreValuePercentage": 4,
                      "householdMeasureQuantity": 1,
                      "householdUOM": "0",
                      "ingredients": [
                          "Enriched wheat flour, Water, Yeast*, Sugar, Vegetable oil (canola or soybean), Sesame seeds, Wheat gluten*, Salt, Vinegar*, Calcium propionate, Soybean lecithin, Sorbic acid. *Order may change."
                      ],
                      "ironRoundedOffValue": 2.25,
                      "ironValuePercentage": 13,
                      "metricServingSizeRoundedOffValue": 0,
                      "omega3PublishNutritional": 4,
                      "omega6PublishNutritional": 0,
                      "polyunsaturatedPublishNutritional": 0,
                      "potassiumRoundedOffValue": 75,
                      "potassiumValuePercentage": 2,
                      "proteinRoundedOffValue": 6,
                      "proteinValuePercentage": 6,
                      "saturatedAndTransFatRoundedOffValue": 3,
                      "saturatedAndTransFatValuePercentage": 0.5,
                      "saturatedFatRoundedOffValue": 0.5,
                      "saturatedFatValuePercentage": 3,
                      "servingSize": "72",
                      "servingUOM": "g",
                      "sobeysMayContain": 0,
                      "sodiumRoundedOffValue": 13,
                      "sodiumValuePercentage": 300,
                      "sugarAlcoholRoundedOffValue": 0,
                      "sugarRoundedOffValue": 0,
                      "sugarValuePercentage": 4,
                      "transFatRoundedOffValue": 0,
                      "vitaminAValuePercentage": 0,
                      "vitaminCValuePercentage": 0
                  },
                  "objectID": "334097_EA_0100",
                  "pageSlug": "dempster-s-deluxe-6-pack-hot-dog-buns-432-g",
                  "price": 4.99,
                  "priceQuantity": "1",
                  "scaleLabelFixedWeight": 0,
                  "scaleLabelFixedWeightConcat": "",
                  "scaleLabelFixedWeightUOM": "",
                  "scenePlusPoints": 0,
                  "seasonedRequired": false,
                  "storageInstructions": "13 C",
                  "storeId": "0100",
                  "uom": "EA",
                  "upc": "068721300144",
                  "updatedAt": 1744944577,
                  "weight": "0.432 KG"
              }
          ],
          "hitsPerPage": 30,
          "index": "dxp_product_en",
          "nbHits": 5,
          "nbPages": 1,
          "page": 0,
          "processingTimeMS": 1,
          "processingTimingsMS": {
              "_request": {
                  "roundTrip": 324
              },
              "total": 1
          },
          "renderingContent": {
              "facetOrdering": {
                  "facets": {
                      "order": [
                          "brand"
                      ]
                  },
                  "values": {
                      "brand": {
                          "sortRemainingBy": "alpha"
                      }
                  }
              }
          },
          "serverTimeMS": 4
      },
      "recipes": {
          "exhaustive": {
              "nbHits": true,
              "typo": true
          },
          "exhaustiveNbHits": true,
          "exhaustiveTypo": true,
          "hits": [
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "16.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "iÖGO Frozen Yogurt Vanilla Tub"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "large-flake (old-fashioned) rolled oats"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "all-purpose flour"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "brown sugar"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pumpkin pie spice, divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pure maple syrup, divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cold butter, cut into small cubes"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "peaches, halved and pitted"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat oven to 350°F (180°C)."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In small bowl, stir together oats, flour, brown sugar and 1/4 tsp (1 mL) pumpkin pie spice. Drizzle with 2 tbsp (30 mL) maple syrup and stir to coat. Using fingertips, cut in butter to combine."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Spread oats mixture on small parchment paper–lined baking sheet."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Bake, stirring mixture halfway through, for 15 to 18 minutes or until golden-brown and crisp. Let cool completely and crumble granola into small chunks."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat grill to medium-high heat; grease grates well."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Spoon frozen yogurt into medium bowl. Add half the granola mixture and remaining ¾ tsp (3 mL) pumpkin pie spice. Stir to swirl granola and spice mixture into frozen yogurt. Cover and freeze until ready to serve."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In another medium bowl, toss peaches with remaining 2 tbsp (30 mL) maple syrup. Transfer peaches to grill cut-side down."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Grill for 2 to 3 minutes or until grill-marked. Turn and grill for 1 to 2 minutes or until peaches are heated and tender."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "To serve, top peach halves with the frozen yogurt mixture. Sprinkle with remaining granola."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Grilled Peach Crisp Sundaes"
                      }
                  },
                  "_score": 100,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/nestle-iogo-frozen-yogurt-peach-sundaes",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 16,
                      "skillLevel": "very easy",
                      "totalTime": 120
                  },
                  "createdAt": 1749031710,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/06/grilled-peach-crisp-sundaes.jpg",
                  "ingredients": [
                      {
                          "ingredient": "iÖGO Frozen Yogurt Vanilla Tub",
                          "quantity": {
                              "imperial": "",
                              "metric": "500 mL",
                              "value": "2 cups"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "large-flake (old-fashioned) rolled oats",
                          "quantity": {
                              "imperial": "",
                              "metric": "125 mL",
                              "value": "1⁄2 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "all-purpose flour",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "1⁄4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "brown sugar",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "pumpkin pie spice, divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "5 mL",
                              "value": "1 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "pure maple syrup, divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "1⁄4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cold butter, cut into small cubes",
                          "quantity": {
                              "imperial": "",
                              "metric": "75 mL",
                              "value": "1⁄3 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "peaches, halved and pitted",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Savour summer with this Grilled Peach Sundae made with iÖGO–simple, fresh, and flavourful.",
                  "metaKeywords": "",
                  "metaTitle": "Grilled Peach Crisp Sundaes",
                  "objectID": "123681",
                  "pageSlug": "nestle-iogo-frozen-yogurt-peach-sundaes",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "4",
                  "steps": [
                      "Preheat oven to 350°F (180°C).",
                      "In small bowl, stir together oats, flour, brown sugar and 1/4 tsp (1 mL) pumpkin pie spice. Drizzle with 2 tbsp (30 mL) maple syrup and stir to coat. Using fingertips, cut in butter to combine.",
                      "Spread oats mixture on small parchment paper–lined baking sheet.",
                      "Bake, stirring mixture halfway through, for 15 to 18 minutes or until golden-brown and crisp. Let cool completely and crumble granola into small chunks.",
                      "Preheat grill to medium-high heat; grease grates well.",
                      "Spoon frozen yogurt into medium bowl. Add half the granola mixture and remaining ¾ tsp (3 mL) pumpkin pie spice. Stir to swirl granola and spice mixture into frozen yogurt. Cover and freeze until ready to serve.",
                      "In another medium bowl, toss peaches with remaining 2 tbsp (30 mL) maple syrup. Transfer peaches to grill cut-side down.",
                      "Grill for 2 to 3 minutes or until grill-marked. Turn and grill for 1 to 2 minutes or until peaches are heated and tender.",
                      "To serve, top peach halves with the frozen yogurt mixture. Sprinkle with remaining granola."
                  ],
                  "tips": [
                      "<ul>\r\n<li>Substitute pumpkin spice mixture with apple pie spice, gingerbread spice or chai spice for variation.</li>\r\n<li>Substitute maple syrup with liquid honey if preferred.</li>\r\n</ul>"
                  ],
                  "title": "Grilled Peach Crisp Sundaes",
                  "updatedAt": 1749031710,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "25.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "iÖGO Frozen Yogurt Blueberry Swirl Tub"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "chopped walnuts "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "packed pitted dates"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "coconut oil, melted"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "liquid honey"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "large-flake (old-fashioned) rolled oats"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "strawberries, halved"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "blueberries"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "green grapes, halved"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "blackberries"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In food processor, blend walnuts, dates, coconut oil and honey until nuts are finely ground and mixture comes together. Add rolled oats; pulse until combined. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Divide mixture evenly among 4 lightly greased standard-size muffin cups. Press mixture evenly into bottom and up sides of each cup. Freeze for 1 to 2 hours or until firm and completely frozen."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "To serve, remove tart crusts from muffin cups. Fill each with 1/4 cup (60 mL) frozen yogurt. Top with strawberries, blueberries, grapes and blackberries. "
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Mini Granola Frozen Yogurt Tarts"
                      }
                  },
                  "_score": 99.97,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/nestle-iogo-frozen-yogurt-granola-tarts",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 25,
                      "skillLevel": "very easy",
                      "totalTime": 85
                  },
                  "createdAt": 1749030694,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/06/mini-granola_frozen-yogurt__tarts.jpg",
                  "ingredients": [
                      {
                          "ingredient": "iÖGO Frozen Yogurt Blueberry Swirl Tub",
                          "quantity": {
                              "imperial": "",
                              "metric": "250 mL",
                              "value": "1 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "chopped walnuts ",
                          "quantity": {
                              "imperial": "",
                              "metric": "75 mL",
                              "value": "1⁄3 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "packed pitted dates",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "1⁄4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "coconut oil, melted",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "liquid honey",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "large-flake (old-fashioned) rolled oats",
                          "quantity": {
                              "imperial": "",
                              "metric": "125 mL",
                              "value": "1⁄2 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "strawberries, halved",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "blueberries",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "12"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "green grapes, halved",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "blackberries",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Make iÖGO Blueberry Swirl Mini Granola Frozen Yogurt Tarts for a delicious, wholesome treat. Get the recipe.",
                  "metaKeywords": "",
                  "metaTitle": "Mini Granola Frozen Yogurt Tarts",
                  "objectID": "123679",
                  "pageSlug": "nestle-iogo-frozen-yogurt-granola-tarts",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "4",
                  "steps": [
                      "In food processor, blend walnuts, dates, coconut oil and honey until nuts are finely ground and mixture comes together. Add rolled oats; pulse until combined. ",
                      "Divide mixture evenly among 4 lightly greased standard-size muffin cups. Press mixture evenly into bottom and up sides of each cup. Freeze for 1 to 2 hours or until firm and completely frozen.",
                      "To serve, remove tart crusts from muffin cups. Fill each with 1/4 cup (60 mL) frozen yogurt. Top with strawberries, blueberries, grapes and blackberries. "
                  ],
                  "tips": [
                      "Alternatively, press crust mixture into 3-inch (7.5 cm) tart pans with removable bottoms. ",
                      "Substitute fruit as desired with seasonable options. Try chopped peaches, cherries, plums and raspberries.",
                      "Substitute walnuts with pecans, hazelnuts or almonds if preferred."
                  ],
                  "title": "Mini Granola Frozen Yogurt Tarts",
                  "updatedAt": 1749030694,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "ice cubes"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "candied ginger, coarsely chopped"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lemon, zest finely grated"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Fuze® lemon iced tea, cold"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "ginger beer, cold"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lemon wedge"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Place a tall glass in the freezer."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In a blender, crush the ice cubes with the candied ginger and lemon zest until thick and slushy. Using a spatula, scrape down the sides of the blender as needed."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Place three-quarters of the slush in the chilled glass. Add the iced tea. Mix well. Top off with the ginger beer. Garnish with the remaining slush and the lemon wedge."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Lemon Iced Tea And Ginger Slush"
                      }
                  },
                  "_score": 77.29,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/fuze-ice-tea-lemon",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": null
                  },
                  "createdAt": 1748839117,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/06/lemon-iced-tea-and-ginger-slush.jpg",
                  "ingredients": [
                      {
                          "ingredient": "ice cubes",
                          "quantity": {
                              "imperial": "",
                              "metric": "500 ml",
                              "value": "2 cups"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "candied ginger, coarsely chopped",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lemon, zest finely grated",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "½ "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Fuze® lemon iced tea, cold",
                          "quantity": {
                              "imperial": "",
                              "metric": "125 ml",
                              "value": "½ cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "ginger beer, cold",
                          "quantity": {
                              "imperial": "",
                              "metric": "75 ml",
                              "value": "1⁄3 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lemon wedge",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Zesty, bold, refreshingly easy–this Lemon Fuze Iced Tea & Ginger Slush is a chill treat in just 10 minutes.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "123615",
                  "pageSlug": "fuze-ice-tea-lemon",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "1",
                  "steps": [
                      "Place a tall glass in the freezer.",
                      "In a blender, crush the ice cubes with the candied ginger and lemon zest until thick and slushy. Using a spatula, scrape down the sides of the blender as needed.",
                      "Place three-quarters of the slush in the chilled glass. Add the iced tea. Mix well. Top off with the ginger beer. Garnish with the remaining slush and the lemon wedge."
                  ],
                  "tips": [],
                  "title": "Lemon Iced Tea And Ginger Slush",
                  "updatedAt": 1749210599,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "5.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": ""
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "medium zucchini, ends trimmed"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "baby spinach"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "slices salami, cut in half lengthwise"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "garlic hummus"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Using mandolin slicer, cut each zucchini lengthwise into 6 long, thin slices; 12 pieces total."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Arrange spinach and salami on each slice of zucchini. Roll up layers into a tight pinwheel and secure with toothpick. Make 12 rolls. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Tightly cover and chill, up to 24 hr., before serving. Serve with garlic hummus for dipping. "
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Zucchini, Spinach & Salami Roll Ups"
                      }
                  },
                  "_score": 76.05,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/zucchini-spinach-salami-roll-ups",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "",
                      "inactiveTimeIconUrl": "",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 5,
                      "skillLevel": "",
                      "totalTime": 20
                  },
                  "createdAt": 1587476503,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2020/05/Zucchini_salami.jpg",
                  "ingredients": [
                      {
                          "ingredient": "medium zucchini, ends trimmed",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "baby spinach",
                          "quantity": {
                              "imperial": "",
                              "metric": "125 mL",
                              "value": "½ cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "slices salami, cut in half lengthwise",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "6"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "garlic hummus",
                          "quantity": {
                              "imperial": "",
                              "metric": "125 mL",
                              "value": "½ cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Learn the essentials of Zucchini, Spinach & Salami Roll Ups in this simplified guide. Great for beginners and pros who want to refresh their knowledge.",
                  "metaKeywords": "",
                  "metaTitle": "Zucchini, Spinach & Salami Roll Ups | Sobeys Inc.",
                  "objectID": "55295",
                  "pageSlug": "zucchini-spinach-salami-roll-ups",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "Serves: 4",
                  "steps": [
                      "Using mandolin slicer, cut each zucchini lengthwise into 6 long, thin slices; 12 pieces total.",
                      "Arrange spinach and salami on each slice of zucchini. Roll up layers into a tight pinwheel and secure with toothpick. Make 12 rolls. ",
                      "Tightly cover and chill, up to 24 hr., before serving. Serve with garlic hummus for dipping. "
                  ],
                  "tips": [
                      "Serve with a variety of dips or spreads such as spinach dip, herb and garlic cream cheese or guacamole. "
                  ],
                  "title": "Zucchini, Spinach & Salami Roll Ups",
                  "updatedAt": 1593660502,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "coarsely grated English cucumber (about 1/3 cucumber)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "plain Greek yogourt\t"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "fresh lemon juice (about 1/2 lemon)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "olive oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "finely chopped fresh dill"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cloves garlic, minced"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "salt, or to taste"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pepper to taste"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Place grated cucumber in a sieve set over a bowl to drain off excess liquid."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meanwhile, in a medium bowl, stir together yogourt, lemon juice, olive oil, dill, garlic and grated cucumber. Add salt and pepper to taste. Refrigerate until ready to serve."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Tzatziki Recipe"
                      }
                  },
                  "_score": 64.31,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/tzatziki",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 15
                  },
                  "createdAt": 1587478112,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/Tzatziki_stag-.jpg",
                  "ingredients": [
                      {
                          "ingredient": "coarsely grated English cucumber (about 1/3 cucumber)",
                          "quantity": {
                              "imperial": "",
                              "metric": "175 mL",
                              "value": "3/4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "plain Greek yogourt\t",
                          "quantity": {
                              "imperial": "",
                              "metric": "175 mL",
                              "value": "3/4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "fresh lemon juice (about 1/2 lemon)",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "olive oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "finely chopped fresh dill",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cloves garlic, minced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 or 3"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "salt, or to taste",
                          "quantity": {
                              "imperial": "",
                              "metric": "1 mL",
                              "value": "1/4 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "pepper to taste",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Understand Tzatziki Recipe with clear guidance and essential insights. Ideal for learners seeking practical tips and simplified learning.",
                  "metaKeywords": "",
                  "metaTitle": "Tzatziki Recipe | Sobeys Inc.",
                  "objectID": "56006",
                  "pageSlug": "tzatziki",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "Makes: 1 1/4 cups (300 mL) tzatziki",
                  "steps": [
                      "Place grated cucumber in a sieve set over a bowl to drain off excess liquid.",
                      "Meanwhile, in a medium bowl, stir together yogourt, lemon juice, olive oil, dill, garlic and grated cucumber. Add salt and pepper to taste. Refrigerate until ready to serve."
                  ],
                  "tips": [
                      ""
                  ],
                  "title": "Tzatziki Recipe",
                  "updatedAt": 1740655455,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "shredded rotisserie or leftover cooked chicken"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "barbecue sauce "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Louisiana-style hot sauce "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "tortilla chips "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "shredded Cheddar cheese"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "finely crumbled blue cheese "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "celery stalks, finely chopped "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sliced pickled jalapenos"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "finely chopped green onion"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Protein"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Quick & Easy Meals"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Mexican"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Appetizers"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Soup"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Affordable"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat oven to 400°F (200°C).  In bowl, stir chicken with barbecue sauce and hot sauce until coated. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Lay half the tortilla chips on a large pizza pan or baking sheet. Scatter half the chicken mixture, Cheddar cheese, blue cheese, celery and pickled jalapenos on top. Repeat with another layer of chips and remaining toppings. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Bake 10 min., or until cheese is melted. Sprinkle with green onion. Serve immediately. "
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Buffalo Chicken Nachos"
                      }
                  },
                  "_score": 64.31,
                  "additionalKeywords": "[\"\"]",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/buffalo-chicken-nachos",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 25
                  },
                  "createdAt": 1587476497,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/BuffaloChickenNachos.jpg",
                  "ingredients": [
                      {
                          "ingredient": "shredded rotisserie or leftover cooked chicken",
                          "quantity": {
                              "imperial": "",
                              "metric": "500 mL",
                              "value": "2 cups "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "barbecue sauce ",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "¼ cup "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Louisiana-style hot sauce ",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "tortilla chips ",
                          "quantity": {
                              "imperial": "",
                              "metric": "300 g",
                              "value": "1 bag "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "shredded Cheddar cheese",
                          "quantity": {
                              "imperial": "",
                              "metric": "250 mL",
                              "value": "1 cup "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "finely crumbled blue cheese ",
                          "quantity": {
                              "imperial": "",
                              "metric": "125 mL",
                              "value": "½ cup "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "celery stalks, finely chopped ",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sliced pickled jalapenos",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "¼ cup "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "finely chopped green onion",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "¼ cup "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Hosting a game night? Win your crowd over with our Buffalo Chicken Nachos recipe, it's both crunchy and spicy, the perfect combination!",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "55289",
                  "pageSlug": "buffalo-chicken-nachos",
                  "recipeCategories": [
                      "Meal Type",
                      "Protein",
                      "Quick & Easy Meals"
                  ],
                  "recipeTags": [
                      "Mexican",
                      "Appetizers",
                      "Soup",
                      "Affordable"
                  ],
                  "servings": "Serves: 8",
                  "steps": [
                      "Preheat oven to 400°F (200°C).  In bowl, stir chicken with barbecue sauce and hot sauce until coated. ",
                      "Lay half the tortilla chips on a large pizza pan or baking sheet. Scatter half the chicken mixture, Cheddar cheese, blue cheese, celery and pickled jalapenos on top. Repeat with another layer of chips and remaining toppings. ",
                      "Bake 10 min., or until cheese is melted. Sprinkle with green onion. Serve immediately. "
                  ],
                  "tips": [
                      "Substitute pickled jalapenos with fresh seeded and sliced jalapenos. "
                  ],
                  "title": "Buffalo Chicken Nachos",
                  "updatedAt": 1738758928,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "gochujang “Korean red pepper paste”"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lemon juice"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "liquid honey"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "vegetable oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sesame oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "gochugaru “Korean red pepper powder”"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "soy sauce"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "clove garlic, minced"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "salt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "frozen tiger shrimp, thawed and shells removed with tails on"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "skewers"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "gochugaru “Korean red pepper powder” (optional)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lemon wedges (optional)"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dish"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Seasonal"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preparation Method"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Grilling"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Seafood"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dinner"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Summer"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Family-Friendly"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Shellfish"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In a large bowl, stir together gochujang, lemon juice, honey, vegetable oil, sesame oil, gochugaru, soy sauce, garlic, and salt until combined. Reserve 2 tbsp to a small bowl; set aside."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Add shrimp to the marinade bowl, stirring to coat. Cover and refrigerate for 2 hours or up to overnight."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat BBQ to medium-high heat; grease grill. Thread shrimp on metal or soaked bamboo skewers."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Place skewers on grill, close lid and cook, turning skewers to mark both sides, until shrimp is grill-marked and plump, about 5 minutes. Sprinkle with gochugaru (if using) and serve with lemon wedges."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Korean -Style Fiery Shrimp Skewers"
                      }
                  },
                  "_score": 64.28,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/korean-fiery-shrimp-skewers",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 135
                  },
                  "createdAt": 1747026343,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/05/korean-fiery-shrimp-skewers.jpg",
                  "ingredients": [
                      {
                          "ingredient": "gochujang “Korean red pepper paste”",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lemon juice",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "liquid honey",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "vegetable oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sesame oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "gochugaru “Korean red pepper powder”",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "soy sauce",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "clove garlic, minced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 large"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "salt",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "¼ tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "frozen tiger shrimp, thawed and shells removed with tails on",
                          "quantity": {
                              "imperial": "",
                              "metric": "454 g",
                              "value": "1 pkg"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "skewers",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "6"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "gochugaru “Korean red pepper powder” (optional)",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "½ tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lemon wedges (optional)",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Fire up the grill and add a bold Korean twist to your summer BBQ with these Korean fiery shrimp skewers!",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "123129",
                  "pageSlug": "korean-fiery-shrimp-skewers",
                  "recipeCategories": [
                      "Meal Type",
                      "Dish",
                      "Seasonal",
                      "Preparation Method"
                  ],
                  "recipeTags": [
                      "Grilling",
                      "Seafood",
                      "Dinner",
                      "Summer",
                      "Family-Friendly",
                      "Shellfish"
                  ],
                  "servings": "6",
                  "steps": [
                      "In a large bowl, stir together gochujang, lemon juice, honey, vegetable oil, sesame oil, gochugaru, soy sauce, garlic, and salt until combined. Reserve 2 tbsp to a small bowl; set aside.",
                      "Add shrimp to the marinade bowl, stirring to coat. Cover and refrigerate for 2 hours or up to overnight.",
                      "Preheat BBQ to medium-high heat; grease grill. Thread shrimp on metal or soaked bamboo skewers.",
                      "Place skewers on grill, close lid and cook, turning skewers to mark both sides, until shrimp is grill-marked and plump, about 5 minutes. Sprinkle with gochugaru (if using) and serve with lemon wedges."
                  ],
                  "tips": [
                      "If using bamboo skewers, soak in water for at least 30 minutes."
                  ],
                  "title": "Korean -Style Fiery Shrimp Skewers",
                  "updatedAt": 1747308936,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "chopped zucchini"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "baby spinach"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pumpkin seeds, toasted"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "grated Parmesan cheese "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "clove garlic, roughly chopped"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "finely grated lemon zest"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "extra virgin olive oil "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lemon juice"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Add zucchini, baby spinach, pumpkin seeds, cheese and garlic to a food processor. Pulse until finely chopped. Add lemon zest, olive oil, lemon juice and purée until smooth."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Zucchini & Spinach Pesto"
                      }
                  },
                  "_score": 64.28,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/zucchini-spinach-pesto",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 15
                  },
                  "createdAt": 1587477543,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/Zucchini_Pesto-.jpg",
                  "ingredients": [
                      {
                          "ingredient": "chopped zucchini",
                          "quantity": {
                              "imperial": "",
                              "metric": "250",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "baby spinach",
                          "quantity": {
                              "imperial": "",
                              "metric": "250",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "pumpkin seeds, toasted",
                          "quantity": {
                              "imperial": "",
                              "metric": "60",
                              "value": "1/4"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "grated Parmesan cheese ",
                          "quantity": {
                              "imperial": "",
                              "metric": "60",
                              "value": "1/4"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "clove garlic, roughly chopped",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "finely grated lemon zest",
                          "quantity": {
                              "imperial": "",
                              "metric": "5",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "tsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "extra virgin olive oil ",
                          "quantity": {
                              "imperial": "",
                              "metric": "60",
                              "value": "1/4"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lemon juice",
                          "quantity": {
                              "imperial": "",
                              "metric": "30",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "tbsp",
                              "metric": "mL",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Enjoy the fresh flavours of zucchini spinach pesto, a healthy and vibrant sauce perfect for tossing with pasta, spreading on sandwiches, or dipping.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "55672",
                  "pageSlug": "zucchini-spinach-pesto",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "Serves: 4",
                  "steps": [
                      "Add zucchini, baby spinach, pumpkin seeds, cheese and garlic to a food processor. Pulse until finely chopped. Add lemon zest, olive oil, lemon juice and purée until smooth."
                  ],
                  "tips": [
                      "Serve with linguine or as a sauce with roasted chicken or fish."
                  ],
                  "title": "Zucchini & Spinach Pesto",
                  "updatedAt": 1739427689,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "1455.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "<strong>First Marinade</strong>"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "skinless chicken legs"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "garlic ginger paste"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Kashmiri chili powder"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lemon juice"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "salt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "<strong>Second Marinade</strong>"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "plain yogurt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "mustard oil or vegetable oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "garlic ginger paste"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "kashmiri red chili powder"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "ground coriander"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "garam masala"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "ground cumin"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "salt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pepper"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In a bowl, combine the first marinade ingredients; garlic ginger paste, Kashmiri chili powder, lemon juice and salt, set aside. Pat chicken legs dry, using a sharp knife make deep cuts into the chicken legs. Add chicken to marinade, rubbing marinade into the chicken. Cover and refrigerate 1 hour."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meanwhile, combine the second marinade ingredients; yoghurt, oil, garlic ginger paste, Kashmiri chili powder, coriander, garam masala, cumin, salt and pepper. Set aside. When ready, transfer chicken to second marinade, rubbing the marinade into the chicken. Cover and refrigerate 7-8 hours, up to 24 hours."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Remove chicken from the marinade and let sit covered at room temperature while preheating your BBQ at medium high heat, about 400°F (204°C)."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Grill tandoori chicken for 22-25 mins, turning occasionally and basting with ghee if desired, to an internal temperature of 165°F (74°C)."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Let the tandoori chicken rest 3-5 mins before serving."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Tandoori Chicken"
                      }
                  },
                  "_score": 63.14,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/tandoori-chicken-2",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 1455,
                      "skillLevel": "easy",
                      "totalTime": 40
                  },
                  "createdAt": 1747026109,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/05/tandoori__chicken_.jpg",
                  "ingredients": [
                      {
                          "ingredient": "<strong>First Marinade</strong>",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "skinless chicken legs",
                          "quantity": {
                              "imperial": "",
                              "metric": "4 lb",
                              "value": "8"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "garlic ginger paste",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Kashmiri chili powder",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lemon juice",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "salt",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1⁄2 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "<strong>Second Marinade</strong>",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "plain yogurt",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "mustard oil or vegetable oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "½ cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "garlic ginger paste",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "kashmiri red chili powder",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "ground coriander",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "garam masala",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "ground cumin",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "salt",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "½ tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "pepper",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "½ tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Bring global flavours to your backyard BBQ this summer! This tandoori chicken is perfect for warm-weather grilling.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "123120",
                  "pageSlug": "tandoori-chicken-2",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "4",
                  "steps": [
                      "In a bowl, combine the first marinade ingredients; garlic ginger paste, Kashmiri chili powder, lemon juice and salt, set aside. Pat chicken legs dry, using a sharp knife make deep cuts into the chicken legs. Add chicken to marinade, rubbing marinade into the chicken. Cover and refrigerate 1 hour.",
                      "Meanwhile, combine the second marinade ingredients; yoghurt, oil, garlic ginger paste, Kashmiri chili powder, coriander, garam masala, cumin, salt and pepper. Set aside. When ready, transfer chicken to second marinade, rubbing the marinade into the chicken. Cover and refrigerate 7-8 hours, up to 24 hours.",
                      "Remove chicken from the marinade and let sit covered at room temperature while preheating your BBQ at medium high heat, about 400°F (204°C).",
                      "Grill tandoori chicken for 22-25 mins, turning occasionally and basting with ghee if desired, to an internal temperature of 165°F (74°C).",
                      "Let the tandoori chicken rest 3-5 mins before serving."
                  ],
                  "tips": [
                      "Serve with choice of sides, such as raita, mint chutney, rice, kachumber salad, naan bread or pickled red onions."
                  ],
                  "title": "Tandoori Chicken",
                  "updatedAt": 1747308936,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "<strong>Ssamjang</strong> (Korean bbq dipping paste)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "doenjang, Korean fermented soybean paste,"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "gochujang, “Korean red pepper paste”"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sesame oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": " liquid honey, or granulated sugar"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "green onions, finely chopped"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "clove garlic, minced"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "toasted sesame seeds"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "thickly sliced pork belly (300 g each, approx./ ¼ - ½ -inch thickness)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "red leaf lettuce"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "perilla leaves (tip)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "<strong>Sesame Dipping Oil</strong>"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sesame oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "kosher salt or sea salt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "freshly cracked black pepper"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dish"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Seasonal"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preparation Method"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Quick & Easy Meals"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Grilling"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dinner"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Pork"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Summer"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Family-Friendly"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Ssamjang: In a bowl, stir together doenjang, gochujang, sesame oil, honey, green onions, garlic and sesame seeds until combined. Set aside."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "BBQ pork belly: Preheat BBQ to medium-high heat. Grill pork, uncovered, flipping occasionally until pork is lightly charred on both sides, 2 to 3 minutes (be careful of flare-ups).\r\n"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Sesame Dipping Oil: Serve each guest a small bowl of sesame dipping oil, add sesame oil, sprinkle salt overtop and pepper.\r\n"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "To serve, spread ½ -1 tsp of the ssamjang in the centre of leaf lettuce, top with a small piece of pork belly and kimchi. Fold in all sides of lettuce to make a tight packet.\r\n"
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Korean-Style Pork Belly Lettuce Wraps"
                      }
                  },
                  "_score": 58.41,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/korean-pork-belly-lettuce-wraps",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 15
                  },
                  "createdAt": 1747026345,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/05/korean-style_pork-belly_lettuce_wraps.jpg",
                  "ingredients": [
                      {
                          "ingredient": "<strong>Ssamjang</strong> (Korean bbq dipping paste)",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "doenjang, Korean fermented soybean paste,",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1⁄4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "gochujang, “Korean red pepper paste”",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sesame oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": " liquid honey, or granulated sugar",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "green onions, finely chopped",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "clove garlic, minced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 large"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "toasted sesame seeds",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 ½ tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "thickly sliced pork belly (300 g each, approx./ ¼ - ½ -inch thickness)",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 pkg"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "red leaf lettuce",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "perilla leaves (tip)",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "<strong>Sesame Dipping Oil</strong>",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sesame oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "kosher salt or sea salt",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "½ tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "freshly cracked black pepper",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "¼ tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Have a Korean BBQ at home with these easy to make pork belly lettuce wraps. Brush pork belly with homemade ssamjang sauce and wrap it in red leaf lettuce.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "123131",
                  "pageSlug": "korean-pork-belly-lettuce-wraps",
                  "recipeCategories": [
                      "Meal Type",
                      "Dish",
                      "Seasonal",
                      "Preparation Method",
                      "Quick & Easy Meals"
                  ],
                  "recipeTags": [
                      "Grilling",
                      "Dinner",
                      "Pork",
                      "Summer",
                      "Family-Friendly"
                  ],
                  "servings": "4 to 6",
                  "steps": [
                      "Ssamjang: In a bowl, stir together doenjang, gochujang, sesame oil, honey, green onions, garlic and sesame seeds until combined. Set aside.",
                      "BBQ pork belly: Preheat BBQ to medium-high heat. Grill pork, uncovered, flipping occasionally until pork is lightly charred on both sides, 2 to 3 minutes (be careful of flare-ups).\r\n",
                      "Sesame Dipping Oil: Serve each guest a small bowl of sesame dipping oil, add sesame oil, sprinkle salt overtop and pepper.\r\n",
                      "To serve, spread ½ -1 tsp of the ssamjang in the centre of leaf lettuce, top with a small piece of pork belly and kimchi. Fold in all sides of lettuce to make a tight packet.\r\n"
                  ],
                  "tips": [
                      "<ul>\r\n<li>Ssamjang can be refrigerated for up to 4 days.</li>\r\n<li>Ssamjang means paste or sauce for wraps and is an umami bomb of sweet, salty, spicy and tingly fermented perfection paired with Korean-style bbq, short ribs, pork belly or marinated sliced beef. </li>\r\n</ul>"
                  ],
                  "title": "Korean-Style Pork Belly Lettuce Wraps",
                  "updatedAt": 1747308936,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "5.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "thinly sliced strawberries"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pomegranates seeds"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "raspberries or blackberries , halved"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Guava or Cherry Sparkling Water"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lemonade (approx.)"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dish"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Seasonal"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Frozen Desserts"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Summer"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Family-Friendly"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Fill popsicle trays with fruit. Half fill with sparkling water; top with lemonade. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Freeze until firm, 3 - 4 hours. "
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Sparkling Water Popsicles"
                      }
                  },
                  "_score": 58.41,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/sparkling-water-popsicles",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 5,
                      "skillLevel": "very easy",
                      "totalTime": 240
                  },
                  "createdAt": 1747026099,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/05/sparkling__water-popsicles.jpg",
                  "ingredients": [
                      {
                          "ingredient": "thinly sliced strawberries",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "pomegranates seeds",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "½ cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "raspberries or blackberries , halved",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Compliments Guava or Cherry Sparkling Water",
                          "quantity": {
                              "imperial": "",
                              "metric": "355 mL",
                              "value": "1 can"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lemonade (approx.)",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Cool down this summer with homemade sparkling water popsicles. Made with fresh fruit and sparkling water, these are a fun treat for the whole family.",
                  "metaKeywords": "",
                  "metaTitle": "Sparkling Water Popsicles",
                  "objectID": "123110",
                  "pageSlug": "sparkling-water-popsicles",
                  "recipeCategories": [
                      "Meal Type",
                      "Dish",
                      "Seasonal"
                  ],
                  "recipeTags": [
                      "Frozen Desserts",
                      "Summer",
                      "Family-Friendly"
                  ],
                  "servings": "10 (⅓ cup/75 mL molds)",
                  "steps": [
                      "Fill popsicle trays with fruit. Half fill with sparkling water; top with lemonade. ",
                      "Freeze until firm, 3 - 4 hours. "
                  ],
                  "tips": [
                      "Don’t have lemonade? Stir sparkling water with agave syrup in a measure glass and fill the prepared popsicle tray."
                  ],
                  "title": "Sparkling Water Popsicles",
                  "updatedAt": 1747395357,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "2.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Half & Half Lemonade and Iced Tea"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "fresh orange juice"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sparkling rosé wine"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "fresh blueberries"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Fresh strawberries, cut into small pieces"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cubes of watermelon"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "slice of watermelon (for garnish)"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Drinks"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Seasonal"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Quick & Easy Meals"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Cocktails"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Summer"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In an ice-filled oversized wine glass, add Half & Half Lemonade & Iced Tea and fresh orange juice."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Add fruit and then top with sparkling pink wine."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Garnish with a large watermelon slice or chunk on the rim of the glass."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Lemonade Iced Tea Sangria"
                      }
                  },
                  "_score": 58.41,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/lemonade-iced-tea-sangria",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 2,
                      "skillLevel": "very easy",
                      "totalTime": 3
                  },
                  "createdAt": 1747025848,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/05/lemonade_iced_tea-sangria.jpg",
                  "ingredients": [
                      {
                          "ingredient": "Compliments Half & Half Lemonade and Iced Tea",
                          "quantity": {
                              "imperial": "",
                              "metric": "120 mL",
                              "value": "4 oz"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "fresh orange juice",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "½ oz"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sparkling rosé wine",
                          "quantity": {
                              "imperial": "",
                              "metric": "120 mL",
                              "value": "4 oz"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "fresh blueberries",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "5"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Fresh strawberries, cut into small pieces",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "3"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cubes of watermelon",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "10 small"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "slice of watermelon (for garnish)",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "This fresh take on sangria brings together all the best things of summer—fresh, in-season fruit, lemonade, iced tea and sparkling rosé wine.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "123085",
                  "pageSlug": "lemonade-iced-tea-sangria",
                  "recipeCategories": [
                      "Drinks",
                      "Seasonal",
                      "Quick & Easy Meals"
                  ],
                  "recipeTags": [
                      "Cocktails",
                      "Summer"
                  ],
                  "servings": "8.5 oz (255 mL)",
                  "steps": [
                      "In an ice-filled oversized wine glass, add Half & Half Lemonade & Iced Tea and fresh orange juice.",
                      "Add fruit and then top with sparkling pink wine.",
                      "Garnish with a large watermelon slice or chunk on the rim of the glass."
                  ],
                  "tips": [
                      "ZERO-PROOF IT: Use sparkling pink grapefruit instead of rosé wine."
                  ],
                  "title": "Lemonade Iced Tea Sangria",
                  "updatedAt": 1747395359,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "oyster sauce"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "beef bouillon concentrate"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "soy sauce (optional)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sesame oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sugar"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cornstarch"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "all-purpose flour"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "garlic, halved lengthwise"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "onion, halved"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "bay leaf"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "assorted uncooked meat or seafood such as beef,<br/> chicken or lobster, in bite-sized pieces"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cooked mini potatoes "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "bite-size assorted veggies such as broccoli florets, <br/>blanched green beans, mushrooms"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Quick & Easy Meals"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dinner"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "30 Minutes or Less"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In medium saucepan, combine 4 cups (1 L water), oyster sauce, beef bouillon concentrate, soy sauce (if using), sesame oil and sugar. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In cup, whisk together cornstarch, flour and 1/2 cup (125 mL) water until smooth. Whisk into saucepan mixture. Add garlic, onion and bay leaf. Cover loosely and bring to rapid simmer over medium-high heat. Uncover and reduce heat to low; simmer 10 to 12 min., stirring frequently with whisk until froth subsides and sauce is slightly thickened."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Remove garlic, onion and bay leaf with slotted spoon and discard. Adjust flavours to suit taste, if desired. Pour hot pot broth into fondue pot (use an electric fondue pot set to a low simmer for cooking raw foods)."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Cook meats and veggies in hot pot broth. When broth level drops too low to keep foods submerged add small amounts of boiling water to fondue pot. Serve with assorted dipping sauces, such as aioli and Asian-style chili sauce."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Asian-Style Hot Pot"
                      }
                  },
                  "_score": 58.41,
                  "additionalKeywords": "[\"\"]",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/asian-style-hot-pot",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 30
                  },
                  "createdAt": 1587476070,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/asian-style-hot-pot.jpg",
                  "ingredients": [
                      {
                          "ingredient": "oyster sauce",
                          "quantity": {
                              "imperial": "",
                              "metric": "45 mL",
                              "value": "3 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "beef bouillon concentrate",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "soy sauce (optional)",
                          "quantity": {
                              "imperial": "",
                              "metric": "5 mL",
                              "value": "1 tsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sesame oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "2 mL",
                              "value": "1/2 tsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sugar",
                          "quantity": {
                              "imperial": "",
                              "metric": "2 mL",
                              "value": "1/2 tsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cornstarch",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "all-purpose flour",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "garlic, halved lengthwise",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4 cloves "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "onion, halved",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "bay leaf",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "assorted uncooked meat or seafood such as beef,<br/> chicken or lobster, in bite-sized pieces",
                          "quantity": {
                              "imperial": "",
                              "metric": "500 g",
                              "value": "1 lb "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cooked mini potatoes ",
                          "quantity": {
                              "imperial": "",
                              "metric": "300 g",
                              "value": "10 oz "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "bite-size assorted veggies such as broccoli florets, <br/>blanched green beans, mushrooms",
                          "quantity": {
                              "imperial": "",
                              "metric": "1 L",
                              "value": "4 cups "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Warm up with this flavourful Asian-style hot pot recipe, filled with a savoury broth and an assortment of meats, seafood, and vegetables.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "54914",
                  "pageSlug": "asian-style-hot-pot",
                  "recipeCategories": [
                      "Meal Type",
                      "Quick & Easy Meals"
                  ],
                  "recipeTags": [
                      "Dinner",
                      "30 Minutes or Less"
                  ],
                  "servings": "Serves: 4",
                  "steps": [
                      "In medium saucepan, combine 4 cups (1 L water), oyster sauce, beef bouillon concentrate, soy sauce (if using), sesame oil and sugar. ",
                      "In cup, whisk together cornstarch, flour and 1/2 cup (125 mL) water until smooth. Whisk into saucepan mixture. Add garlic, onion and bay leaf. Cover loosely and bring to rapid simmer over medium-high heat. Uncover and reduce heat to low; simmer 10 to 12 min., stirring frequently with whisk until froth subsides and sauce is slightly thickened.",
                      "Remove garlic, onion and bay leaf with slotted spoon and discard. Adjust flavours to suit taste, if desired. Pour hot pot broth into fondue pot (use an electric fondue pot set to a low simmer for cooking raw foods).",
                      "Cook meats and veggies in hot pot broth. When broth level drops too low to keep foods submerged add small amounts of boiling water to fondue pot. Serve with assorted dipping sauces, such as aioli and Asian-style chili sauce."
                  ],
                  "tips": [
                      "Recipe can be doubled to serve a crowd and placed into a larger fondue pot or 2 separate ones. "
                  ],
                  "title": "Asian-Style Hot Pot",
                  "updatedAt": 1738919140,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "15.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Sensations by Compliments Uncooked Extra Large Black Tiger Shrimp (26/30 count) , thawed"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "small zucchini, cut into rounds "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "red pepper, cut into 1-in. (2.5-cm) pieces  "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "red onion, cut into 1-in. (2.5-cm) pieces  "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "spicy marinade such as Sensations by Compliments Piri Piri Marinade "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "finely chopped fresh chives"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lime wedges, for serving"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "4 metal skewers (12 in./30 cm each) or 8 shorter wooden skewers (soaked)"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Quick & Easy Meals"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dietary Needs"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Cuisine Type"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Appetizers"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Affordable"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "30 Minutes or Less"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Seafood"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Alternating ingredients, thread shrimp and vegetable pieces onto skewers. Brush on marinade."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Place skewers on grill preheated to medium-high. Cook 3 to 5 min., turning once, or until shrimp is cooked through (internal temperature 165°F/74°C) and veggies are tender."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Sprinkle with chives. Serve with lime wedges."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Piri Piri Shrimp Skewers"
                      }
                  },
                  "_score": 58.41,
                  "additionalKeywords": "[\"\"]",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/piri-piri-shrimp-skewers",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 15,
                      "skillLevel": "very easy",
                      "totalTime": 30
                  },
                  "createdAt": 1587475488,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/Recipe_Piri_Piri_Shrimp_Skewers.png",
                  "ingredients": [
                      {
                          "ingredient": "Sensations by Compliments Uncooked Extra Large Black Tiger Shrimp (26/30 count) , thawed",
                          "quantity": {
                              "imperial": "",
                              "metric": "454 g",
                              "value": "1 pkg "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "small zucchini, cut into rounds ",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "red pepper, cut into 1-in. (2.5-cm) pieces  ",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "red onion, cut into 1-in. (2.5-cm) pieces  ",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1/2"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "spicy marinade such as Sensations by Compliments Piri Piri Marinade ",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "1/4 cup "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "finely chopped fresh chives",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lime wedges, for serving",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "4 metal skewers (12 in./30 cm each) or 8 shorter wooden skewers (soaked)",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Our Piri Piri Shrimp Skewers recipe is a quick and easy crowd pleasing spicy dish to serve at any BBQ event. Get this recipe at Sobeys.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "54509",
                  "pageSlug": "piri-piri-shrimp-skewers",
                  "recipeCategories": [
                      "Meal Type",
                      "Quick & Easy Meals",
                      "Dietary Needs",
                      "Cuisine Type"
                  ],
                  "recipeTags": [
                      "Appetizers",
                      "Affordable",
                      "30 Minutes or Less",
                      "Seafood"
                  ],
                  "servings": "Serves: 4",
                  "steps": [
                      "Alternating ingredients, thread shrimp and vegetable pieces onto skewers. Brush on marinade.",
                      "Place skewers on grill preheated to medium-high. Cook 3 to 5 min., turning once, or until shrimp is cooked through (internal temperature 165°F/74°C) and veggies are tender.",
                      "Sprinkle with chives. Serve with lime wedges."
                  ],
                  "tips": [
                      "If serving to kids, use a non-spicy grilling sauce."
                  ],
                  "title": "Piri Piri Shrimp Skewers",
                  "updatedAt": 1738559471,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "canola oil, divided (only 2 tbsp/30 mL oil is required for steam method)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "shiitake mushrooms, stems removed, thinly sliced"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "green onions, thinly sliced, divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cloves garlic, minced"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lean ground pork"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "soy sauce"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sesame oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cornstarch"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "square wonton wrappers "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "hoisin sauce for dipping"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Heat 2 tbsp (30 mL) canola oil in skillet over medium-high heat. Cook mushrooms until slightly softened, about 2 min. Add half the green onions and the garlic. Cook, stirring, 1 min. until fragrant. Transfer to large bowl to cool completely. Mix in pork, soy sauce, sesame oil and cornstarch.  "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Lay 1 wrapper on work surface and brush edges with water. Place 1 1/2 tsp (7 mL) filling in centre. To make \"flower\" dumplings, bring the 4 corners of the wrapper together in the centre over the filling. Pinch to seal the 4 \"openings\",  creating an \"X\" pattern on top of the dumpling. Pinch the centre to close any holes. (Or to make dumpling \"purses\", draw up 2 opposite corners of each wrapper, press edges together, then press 3 or 4 pleats along sealed edge.) Place dumplings on parchment paper-lined baking tray. Make 48 dumplings. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "You can either pan-fry or steam dumplings. To pan-fry in batches of 12: Heat about 1 tbsp (15 mL) oil in large non-stick skillet set over medium-high heat. Place batches of dumplings (flat-side down, if flower-shaped) in skillet and cook about 1 min. or until bottoms start to brown. Add 2/3 cup (150 mL) water; cover and cook 8 to 10 min. until filling is cooked through, bottoms are crispy and wrappers are tender. To steam: Working in batches, arrange dumplings in single layer in parchment-lined steamer. Fit steamer over wok or saucepan with 2 in. (5 cm) simmering water in bottom (do not let water touch dumplings). Cover and steam 6 to 8 min. until filling is cooked through and wrappers are tender.  "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Arrange dumplings on serving platter. Garnish with remaining green onions. Serve with hoisin sauce<br/> for dipping. "
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Chinese-Style Pork Dumplings 2 Ways"
                      }
                  },
                  "_score": 56.94,
                  "additionalKeywords": "[\"\"]",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/chinese-style-pork-dumplings-2-ways",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 60
                  },
                  "createdAt": 1587476114,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2022/01/recipe_chinese_style_pork_dumplings-twoways.jpg",
                  "ingredients": [
                      {
                          "ingredient": "canola oil, divided (only 2 tbsp/30 mL oil is required for steam method)",
                          "quantity": {
                              "imperial": "",
                              "metric": "75 mL",
                              "value": "1/3 cup "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "shiitake mushrooms, stems removed, thinly sliced",
                          "quantity": {
                              "imperial": "",
                              "metric": "125 g",
                              "value": "4 oz"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "green onions, thinly sliced, divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cloves garlic, minced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lean ground pork",
                          "quantity": {
                              "imperial": "",
                              "metric": "250 g",
                              "value": "1/2 lb"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "soy sauce",
                          "quantity": {
                              "imperial": "",
                              "metric": "20 mL",
                              "value": "4 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sesame oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cornstarch",
                          "quantity": {
                              "imperial": "",
                              "metric": "5 mL",
                              "value": "1 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "square wonton wrappers ",
                          "quantity": {
                              "imperial": "",
                              "metric": "400 g",
                              "value": "1 pkg"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "hoisin sauce for dipping",
                          "quantity": {
                              "imperial": "",
                              "metric": "125 mL",
                              "value": "1/2 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Love dumplings? Find out how to make Chinese-style pork dumplings with two simple methods. Perfect for any meal. Start cooking now!",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "54956",
                  "pageSlug": "chinese-style-pork-dumplings-2-ways",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "48 dumplings",
                  "steps": [
                      "Heat 2 tbsp (30 mL) canola oil in skillet over medium-high heat. Cook mushrooms until slightly softened, about 2 min. Add half the green onions and the garlic. Cook, stirring, 1 min. until fragrant. Transfer to large bowl to cool completely. Mix in pork, soy sauce, sesame oil and cornstarch.  ",
                      "Lay 1 wrapper on work surface and brush edges with water. Place 1 1/2 tsp (7 mL) filling in centre. To make \"flower\" dumplings, bring the 4 corners of the wrapper together in the centre over the filling. Pinch to seal the 4 \"openings\",  creating an \"X\" pattern on top of the dumpling. Pinch the centre to close any holes. (Or to make dumpling \"purses\", draw up 2 opposite corners of each wrapper, press edges together, then press 3 or 4 pleats along sealed edge.) Place dumplings on parchment paper-lined baking tray. Make 48 dumplings. ",
                      "You can either pan-fry or steam dumplings. To pan-fry in batches of 12: Heat about 1 tbsp (15 mL) oil in large non-stick skillet set over medium-high heat. Place batches of dumplings (flat-side down, if flower-shaped) in skillet and cook about 1 min. or until bottoms start to brown. Add 2/3 cup (150 mL) water; cover and cook 8 to 10 min. until filling is cooked through, bottoms are crispy and wrappers are tender. To steam: Working in batches, arrange dumplings in single layer in parchment-lined steamer. Fit steamer over wok or saucepan with 2 in. (5 cm) simmering water in bottom (do not let water touch dumplings). Cover and steam 6 to 8 min. until filling is cooked through and wrappers are tender.  ",
                      "Arrange dumplings on serving platter. Garnish with remaining green onions. Serve with hoisin sauce<br/> for dipping. "
                  ],
                  "tips": [
                      "To freeze, lay dumplings in a single layer on a parchment-lined baking sheet. Freeze for 2 hr. until hard, then transfer to a re-sealable plastic bag. Dumplings can be frozen up to 1 month. To cook from frozen, pan-fry or steam about 15 min."
                  ],
                  "title": "Chinese-Style Pork Dumplings 2 Ways",
                  "updatedAt": 1738318959,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "boneless pork sirloin roast"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Canola Oil, divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "dried thyme"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "salt and pepper, divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "parsnips 7 or 8"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "head garlic"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Apple Cider"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cornstarch"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Liquid Honey"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Unsalted Butter"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "finely chopped Compliments Chives"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dish"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Cuisine"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dinner"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Pork"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Family-Friendly"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat oven to 190°C (375°F). Rub all sides of the pork roast with 1 tbsp (15 mL) of the canola oil; season with the thyme and most of the salt and pepper. Peel the parsnips and quarter lengthwise. Pull apart the head of garlic, peel and roughly crush the cloves.\r\n\r\n"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Heat a large frypan over medium-high heat. Brown the pork on all sides, about 5 min.; transfer to a roasting pan. Using the same frypan, bring the remaining 1 tbsp (15 mL) canola oil to medium-high heat. Add the parsnips, garlic, remaining salt and pepper. Cook, turning often, until parsnips are golden and lightly caramelized, about 3 min. Place the parsnips and garlic in a single layer around the pork in the roasting pan. Roast 30 min. then pour the apple cider into the roasting pan. Continue roasting another 30 min., basting 2 or 3 times, or until the pork reaches an internal temperature of 71°C (160°F).\r\n\r\n"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Transfer the pork to a cutting board to rest. Place parsnips on a serving platter; keep warm. Place the roasting pan on the stove over medium-high heat and bring the pan juices to a simmer. Meanwhile, in a small dish, whisk the cornstarch with 2 tbsp (30 mL) water until smooth then whisk in the honey. Whisk this slurry into the pan juices, simmer until thickened, 2 to 3 min. Turn off heat; whisk in the butter until melted and emulsified.\r\n\r\n"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Slice the pork roast across the grain. Arrange slices on the platter alongside the parsnips and garlic. Pour the apple cider sauce over the pork. Garnish with chives to serve.\r\n\r\n"
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Apple Cider Glazed Pork Roast and Parsnips"
                      }
                  },
                  "_score": 56.06,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/apple-cider-glazed-pork-roast-and-parsnips",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 90
                  },
                  "createdAt": 1695183253,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/10/apple-cider-glazed-pork-roast-and-parsnips.jpg",
                  "ingredients": [
                      {
                          "ingredient": "boneless pork sirloin roast",
                          "quantity": {
                              "imperial": "",
                              "metric": "1 kg",
                              "value": "2 lb"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Compliments Canola Oil, divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "dried thyme",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "salt and pepper, divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "2 mL",
                              "value": "1/2 tsp each"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "parsnips 7 or 8",
                          "quantity": {
                              "imperial": "",
                              "metric": "350 g",
                              "value": "1 bag"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "head garlic",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Compliments Apple Cider",
                          "quantity": {
                              "imperial": "",
                              "metric": "500 mL",
                              "value": "2 cups"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cornstarch",
                          "quantity": {
                              "imperial": "",
                              "metric": "5 mL",
                              "value": "1 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Compliments Liquid Honey",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Compliments Unsalted Butter",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "finely chopped Compliments Chives",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Explore Apple Cider Glazed Pork Roast and Parsnips through this helpful guide. Learn key concepts, actionable strategies, and beginner-friendly explanations.",
                  "metaKeywords": "",
                  "metaTitle": "Apple Cider Glazed Pork Roast and Parsnips | Sobeys Inc.",
                  "objectID": "111248",
                  "pageSlug": "apple-cider-glazed-pork-roast-and-parsnips",
                  "recipeCategories": [
                      "Meal Type",
                      "Dish",
                      "Cuisine"
                  ],
                  "recipeTags": [
                      "Dinner",
                      "Pork",
                      "Family-Friendly"
                  ],
                  "servings": "4",
                  "steps": [
                      "Preheat oven to 190°C (375°F). Rub all sides of the pork roast with 1 tbsp (15 mL) of the canola oil; season with the thyme and most of the salt and pepper. Peel the parsnips and quarter lengthwise. Pull apart the head of garlic, peel and roughly crush the cloves.\r\n\r\n",
                      "Heat a large frypan over medium-high heat. Brown the pork on all sides, about 5 min.; transfer to a roasting pan. Using the same frypan, bring the remaining 1 tbsp (15 mL) canola oil to medium-high heat. Add the parsnips, garlic, remaining salt and pepper. Cook, turning often, until parsnips are golden and lightly caramelized, about 3 min. Place the parsnips and garlic in a single layer around the pork in the roasting pan. Roast 30 min. then pour the apple cider into the roasting pan. Continue roasting another 30 min., basting 2 or 3 times, or until the pork reaches an internal temperature of 71°C (160°F).\r\n\r\n",
                      "Transfer the pork to a cutting board to rest. Place parsnips on a serving platter; keep warm. Place the roasting pan on the stove over medium-high heat and bring the pan juices to a simmer. Meanwhile, in a small dish, whisk the cornstarch with 2 tbsp (30 mL) water until smooth then whisk in the honey. Whisk this slurry into the pan juices, simmer until thickened, 2 to 3 min. Turn off heat; whisk in the butter until melted and emulsified.\r\n\r\n",
                      "Slice the pork roast across the grain. Arrange slices on the platter alongside the parsnips and garlic. Pour the apple cider sauce over the pork. Garnish with chives to serve.\r\n\r\n"
                  ],
                  "tips": [],
                  "title": "Apple Cider Glazed Pork Roast and Parsnips",
                  "updatedAt": 1708506602,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "25.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "onion, chopped"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "carrot, cut into small dice"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "celery stalk, thinly sliced"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "garlic clove, chopped"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "olive oil, plus more for serving      "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "dried Puy lentils, rinsed and drained  "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "vegetable broth"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "water"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "tomato paste"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Dijon mustard"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "thyme sprig"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "bay leaf"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "white mushrooms, quartered"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Brussels sprouts, sliced  "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "tomato, diced"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dietary Needs"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dinner"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Vegan"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In a pot over medium-high heat, brown the onion, carrot, celery and garlic in 1 tbsp (15 ml) of the oil. Add the lentils and mix well. Add the broth, water, tomato paste, mustard and herbs. Bring to a boil. Cover and simmer over low heat for 40 minutes or until the lentils are tender. Remove and compost the thyme and bay leaf. Season with salt and pepper."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meanwhile, in a large non-stick skillet over medium-high heat, brown the mushrooms in 2 tbsp (30 ml) of the oil. Season with salt and pepper. Set aside on a plate."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In the same skillet over medium-high heat, cook the Brussels sprouts in the remaining oil until al dente, about 2 to 3 minutes. Season with salt and pepper."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Add the mushrooms and Brussels sprouts to the pot of lentils. Cook for another 2 minutes while stirring. Add more broth as needed. Adjust the seasoning."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Serve the stew in shallow bowls. Top with the diced tomato and a drizzle of olive oil. Serve with slices of country bread, if desired."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Vegan Lentil Stew"
                      }
                  },
                  "_score": 55.76,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/vegan-lentil-stew-2",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 25,
                      "skillLevel": "very easy",
                      "totalTime": 50
                  },
                  "createdAt": 1708492181,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/vegan-lentil-stew.jpg",
                  "ingredients": [
                      {
                          "ingredient": "onion, chopped",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "carrot, cut into small dice",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "celery stalk, thinly sliced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "garlic clove, chopped",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "olive oil, plus more for serving      ",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 ml",
                              "value": "¼ cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "dried Puy lentils, rinsed and drained  ",
                          "quantity": {
                              "imperial": "",
                              "metric": "430 g",
                              "value": "2 cups"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "vegetable broth",
                          "quantity": {
                              "imperial": "",
                              "metric": "625 ml",
                              "value": "2 ½ cups"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "water",
                          "quantity": {
                              "imperial": "",
                              "metric": "500 ml",
                              "value": "2 cups"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "tomato paste",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 ml",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Dijon mustard",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 ml",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "thyme sprig",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "bay leaf",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "white mushrooms, quartered",
                          "quantity": {
                              "imperial": "",
                              "metric": "225 g",
                              "value": "1/2 lb"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Brussels sprouts, sliced  ",
                          "quantity": {
                              "imperial": "",
                              "metric": "340 g",
                              "value": "3/4 lb"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "tomato, diced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Get started with Vegan Lentil Stew and unlock helpful tips, actionable advice, and best practices to enhance your expertise quickly.",
                  "metaKeywords": "",
                  "metaTitle": "Vegan Lentil Stew | Sobeys Inc.",
                  "objectID": "113205",
                  "pageSlug": "vegan-lentil-stew-2",
                  "recipeCategories": [
                      "Meal Type",
                      "Dietary Needs"
                  ],
                  "recipeTags": [
                      "Dinner",
                      "Vegan"
                  ],
                  "servings": "4",
                  "steps": [
                      "In a pot over medium-high heat, brown the onion, carrot, celery and garlic in 1 tbsp (15 ml) of the oil. Add the lentils and mix well. Add the broth, water, tomato paste, mustard and herbs. Bring to a boil. Cover and simmer over low heat for 40 minutes or until the lentils are tender. Remove and compost the thyme and bay leaf. Season with salt and pepper.",
                      "Meanwhile, in a large non-stick skillet over medium-high heat, brown the mushrooms in 2 tbsp (30 ml) of the oil. Season with salt and pepper. Set aside on a plate.",
                      "In the same skillet over medium-high heat, cook the Brussels sprouts in the remaining oil until al dente, about 2 to 3 minutes. Season with salt and pepper.",
                      "Add the mushrooms and Brussels sprouts to the pot of lentils. Cook for another 2 minutes while stirring. Add more broth as needed. Adjust the seasoning.",
                      "Serve the stew in shallow bowls. Top with the diced tomato and a drizzle of olive oil. Serve with slices of country bread, if desired."
                  ],
                  "tips": [
                      "<ul>\r\n<li>The stew can be prepared a day in advance and reheated the next day just before serving. Add broth to thin out the stew as needed. </li>\r\n</ul>"
                  ],
                  "title": "Vegan Lentil Stew",
                  "updatedAt": 1741079798,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "15.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": ""
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "1 medium sweet potato, cut lengthwise into eight</br> 1/4-in. (5-mm) thick slices"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "almond butter"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "plain Greek yogourt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "honey"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "lemon zest"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "blueberries"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "chopped fresh mint"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "herbed goat cheese"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "finely chopped sundried tomatoes"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "green onion, finely sliced"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Place sweet potato slices in toaster on low setting 8 to 10 min. or until golden on the outside and tender and cooked on the inside (Note: Times may vary depending on toaster.) "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Spread half the sweet potato toasts with almond butter. In small bowl, stir together yogourt, honey and lemon zest. Spread mixture on top of almond butter. Sprinkle with blueberries and mint. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "On remaining sweet potato toasts, spread herbed goat cheese and sprinkle with sundried tomatoes and green onion. "
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Sweet Potato Toast Two Ways: Sweet & Savoury"
                      }
                  },
                  "_score": 55.17,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/sweet-potato-toast-two-ways-sweet-savoury",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 15,
                      "skillLevel": "",
                      "totalTime": 30
                  },
                  "createdAt": 1587475793,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2020/05/Recipe_Sweet_Potato_Toast.jpg",
                  "ingredients": [
                      {
                          "ingredient": "1 medium sweet potato, cut lengthwise into eight</br> 1/4-in. (5-mm) thick slices",
                          "quantity": {
                              "imperial": "",
                              "metric": "750 g",
                              "value": "11/2 lb"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "almond butter",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "plain Greek yogourt",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "honey",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "lemon zest",
                          "quantity": {
                              "imperial": "",
                              "metric": "1 mL",
                              "value": "1/4 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "blueberries",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "1/4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "chopped fresh mint",
                          "quantity": {
                              "imperial": "",
                              "metric": "10 mL",
                              "value": "2 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "herbed goat cheese",
                          "quantity": {
                              "imperial": "",
                              "metric": "75 mL",
                              "value": "1/3 cup "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "finely chopped sundried tomatoes",
                          "quantity": {
                              "imperial": "",
                              "metric": "30 mL",
                              "value": "2 tbsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "green onion, finely sliced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Explore Sweet Potato Toast Two Ways: Sweet & Savoury through this helpful guide. Learn key concepts, actionable strategies, and beginner-friendly explanations.",
                  "metaKeywords": "",
                  "metaTitle": "Sweet Potato Toast Two Ways: Sweet & Savoury | Sobeys Inc.",
                  "objectID": "54713",
                  "pageSlug": "sweet-potato-toast-two-ways-sweet-savoury",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "Serves: 4",
                  "steps": [
                      "Place sweet potato slices in toaster on low setting 8 to 10 min. or until golden on the outside and tender and cooked on the inside (Note: Times may vary depending on toaster.) ",
                      "Spread half the sweet potato toasts with almond butter. In small bowl, stir together yogourt, honey and lemon zest. Spread mixture on top of almond butter. Sprinkle with blueberries and mint. ",
                      "On remaining sweet potato toasts, spread herbed goat cheese and sprinkle with sundried tomatoes and green onion. "
                  ],
                  "tips": [
                      "To make a larger batch, roast sliced sweet potatoes on a parchment paper-lined baking sheet in oven. "
                  ],
                  "title": "Sweet Potato Toast Two Ways: Sweet & Savoury",
                  "updatedAt": 1593660430,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "medium"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "<strong>Marinade (makes 31⁄2 cups)</strong>"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "onion, roughly chopped"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Asian pear, peeled and roughly chopped (or bosc pear)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cloves garlic, halved"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "piece ginger, peeled and chopped"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "soy sauce"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "water"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "packed brown sugar"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "liquid honey"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "mirin or"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "freshly ground pepper"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "salt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sesame oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "toasted sesame seeds for garnish"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Korean-style grilling ribs"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dish"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Seasonal"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preparation Method"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Beef"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dinner"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Family-Friendly"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Grilling"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Summer"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In food processor, combine onion, Asian pear, garlic, and ginger; whirl until almost smooth. Add soy sauce, water, brown sugar, honey, mirin, pepper, and salt; whirl until smooth. Scrape into a large bowl; stir in sesame oil."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Add beef to marinade, stirring to coat evenly. Transfer to a rectangular dish and lay ribs flat. Cover and marinate for at least 2 hours or overnight in the fridge for best results."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat BBQ to medium-high heat. Remove steak from marinade, letting excess drip. Grill ribs, uncovered, flipping occasionally until beef is lightly charred on both side, 3 to 4 minutes."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "To serve, cut ribs with scissors to cut bite-sized pieces and serve with ssamjang, leaf lettuce, kimchi and pickled cucumber salad."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Kalbi Korean-Style Ribs"
                      }
                  },
                  "_score": 54.29,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/kalbi-korean-ribs",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "medium",
                      "totalTime": 130
                  },
                  "createdAt": 1747026339,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/05/kalbi-korean-ribs.jpg",
                  "ingredients": [
                      {
                          "ingredient": "<strong>Marinade (makes 31⁄2 cups)</strong>",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "onion, roughly chopped",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Asian pear, peeled and roughly chopped (or bosc pear)",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cloves garlic, halved",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "6"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "piece ginger, peeled and chopped",
                          "quantity": {
                              "imperial": "",
                              "metric": "2.5 cm",
                              "value": "1-inch"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "soy sauce",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "3⁄4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "water",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1⁄3 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "packed brown sugar",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1⁄3  cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "liquid honey",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "mirin or",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "freshly ground pepper",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "salt",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "¾ tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sesame oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "3 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "toasted sesame seeds for garnish",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Korean-style grilling ribs",
                          "quantity": {
                              "imperial": "",
                              "metric": "1.3 kg",
                              "value": "3 lbs"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Marinated in a rich, sweet-savoury blend of soy, garlic and sesame, these tender, juicy kalbi ribs belong on your grill this summer!",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "123125",
                  "pageSlug": "kalbi-korean-ribs",
                  "recipeCategories": [
                      "Meal Type",
                      "Dish",
                      "Seasonal",
                      "Preparation Method"
                  ],
                  "recipeTags": [
                      "Beef",
                      "Dinner",
                      "Family-Friendly",
                      "Grilling",
                      "Summer"
                  ],
                  "servings": "6-8",
                  "steps": [
                      "In food processor, combine onion, Asian pear, garlic, and ginger; whirl until almost smooth. Add soy sauce, water, brown sugar, honey, mirin, pepper, and salt; whirl until smooth. Scrape into a large bowl; stir in sesame oil.",
                      "Add beef to marinade, stirring to coat evenly. Transfer to a rectangular dish and lay ribs flat. Cover and marinate for at least 2 hours or overnight in the fridge for best results.",
                      "Preheat BBQ to medium-high heat. Remove steak from marinade, letting excess drip. Grill ribs, uncovered, flipping occasionally until beef is lightly charred on both side, 3 to 4 minutes.",
                      "To serve, cut ribs with scissors to cut bite-sized pieces and serve with ssamjang, leaf lettuce, kimchi and pickled cucumber salad."
                  ],
                  "tips": [
                      "Can’t find mirin? Combine equal parts rice cooking wine and granulated sugar or sub in white wine or vermouth, adding ½ tsp sugar per 1 tbsp of wine."
                  ],
                  "title": "Kalbi Korean-Style Ribs",
                  "updatedAt": 1747308936,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Honeycrisp apple "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Panache Extra Virgin Olive Oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "finely diced red onion"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "minced garlic  "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "dried sage"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Walnut Pieces"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "salt and coarse black pepper, divided "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pork tenderloin"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "slices Compliments Applewood Smoked Bacon"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Cuisine"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dish"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Seasonal"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dinner"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Comfort Food"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Pork"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Fall"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat oven to 190°C (375°F). Leaving the peel on, core and finely dice the apple. Heat a non-stick frypan over medium heat, add the olive oil, apple, onion, garlic, and sage; cook until the apple and onion are softened and lightly caramelized, 5 to 6 min. Stir in the walnuts and season with half the salt and pepper. Transfer mixture to a bowl to cool completely. \r\n"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meanwhile, trim off and discard silver skin from the surface of the pork. Butterfly the tenderloin by cutting it down the middle lengthwise; keeping about ½ in. (1 cm) meat thickness under the knife as it slices, so the tenderloin remains in one piece that opens like a book (do not cut all the way through the pork). Cover with plastic wrap or parchment paper. Use a heavy mug or meat mallet to lightly pound the pork to an even ¼ in. (5 mm) thickness. \r\n"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Season the pork tenderloin on both sides with the remaining salt and pepper. With the cut-side of the tenderloin face-up, spread on the apple stuffing, leaving 1 in. (2.5 cm) space along the edges. Starting at one of the long sides, roll the pork tenderloin tightly over the filling. Wrap the bacon slices in a tight spiral over the rolled tenderloin, slightly overlapping the bacon to cover the pork completely. Use lengths of butcher's twine to tie up the roll tightly, also holding the bacon in place. \r\n"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Set a large oven-proof frypan over medium heat on the stovetop; cook the bacon-wrapped tenderloin until golden brown on all sides, approx. 5 min. Place the frypan and tenderloin into the oven. Roast until the tenderloin reaches and internal temperature of 71°C (160°F). Transfer the tenderloin to a cutting board. Tent with foil to rest 10 min. Slice on the bias into ½ in. (1 cm) thick slices to serve."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Apple and Herb Stuffed Pork Tenderloin"
                      }
                  },
                  "_score": 54.29,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/apple-and-herb-stuffed-pork-tenderloin",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": null
                  },
                  "createdAt": 1696850108,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/10/apple-an-herb-stuffed-pork-tenderloin.jpg",
                  "ingredients": [
                      {
                          "ingredient": "Honeycrisp apple ",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Panache Extra Virgin Olive Oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "finely diced red onion",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "1/4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "minced garlic  ",
                          "quantity": {
                              "imperial": "",
                              "metric": "15 mL",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "dried sage",
                          "quantity": {
                              "imperial": "",
                              "metric": "2 mL",
                              "value": "1/2 tsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Compliments Walnut Pieces",
                          "quantity": {
                              "imperial": "",
                              "metric": "60 mL",
                              "value": "1/4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "salt and coarse black pepper, divided ",
                          "quantity": {
                              "imperial": "",
                              "metric": "1 mL",
                              "value": "1/4 tsp  each"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "pork tenderloin",
                          "quantity": {
                              "imperial": "",
                              "metric": "1 lb",
                              "value": "500 g "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "slices Compliments Applewood Smoked Bacon",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "6"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Combine all the fall flavours on your plate with this stuffed and roasted pork tenderloin! The warm sage, onion and apple make each bite tasty! Try today!",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "111435",
                  "pageSlug": "apple-and-herb-stuffed-pork-tenderloin",
                  "recipeCategories": [
                      "Meal Type",
                      "Cuisine",
                      "Dish",
                      "Seasonal"
                  ],
                  "recipeTags": [
                      "Dinner",
                      "Comfort Food",
                      "Pork",
                      "Fall"
                  ],
                  "servings": "4",
                  "steps": [
                      "Preheat oven to 190°C (375°F). Leaving the peel on, core and finely dice the apple. Heat a non-stick frypan over medium heat, add the olive oil, apple, onion, garlic, and sage; cook until the apple and onion are softened and lightly caramelized, 5 to 6 min. Stir in the walnuts and season with half the salt and pepper. Transfer mixture to a bowl to cool completely. \r\n",
                      "Meanwhile, trim off and discard silver skin from the surface of the pork. Butterfly the tenderloin by cutting it down the middle lengthwise; keeping about ½ in. (1 cm) meat thickness under the knife as it slices, so the tenderloin remains in one piece that opens like a book (do not cut all the way through the pork). Cover with plastic wrap or parchment paper. Use a heavy mug or meat mallet to lightly pound the pork to an even ¼ in. (5 mm) thickness. \r\n",
                      "Season the pork tenderloin on both sides with the remaining salt and pepper. With the cut-side of the tenderloin face-up, spread on the apple stuffing, leaving 1 in. (2.5 cm) space along the edges. Starting at one of the long sides, roll the pork tenderloin tightly over the filling. Wrap the bacon slices in a tight spiral over the rolled tenderloin, slightly overlapping the bacon to cover the pork completely. Use lengths of butcher's twine to tie up the roll tightly, also holding the bacon in place. \r\n",
                      "Set a large oven-proof frypan over medium heat on the stovetop; cook the bacon-wrapped tenderloin until golden brown on all sides, approx. 5 min. Place the frypan and tenderloin into the oven. Roast until the tenderloin reaches and internal temperature of 71°C (160°F). Transfer the tenderloin to a cutting board. Tent with foil to rest 10 min. Slice on the bias into ½ in. (1 cm) thick slices to serve."
                  ],
                  "tips": [],
                  "title": "Apple and Herb Stuffed Pork Tenderloin",
                  "updatedAt": 1711955993,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "5.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": ""
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pineapple"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "bananas, peeled and thinly sliced"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "+ 2 tbsp (30 mL) Compliments Balance Raisin Almond Granola Cereal"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Sensations by Compliments Pure Maple Syrup"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pumpkin pie spice"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Quick & Easy Meals"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Desserts"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "30 Minutes or Less"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "5 Ingredient Meals"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Vegetarian"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat oven to 400°F (200°C)."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Slice pineapple in half lengthwise, including the stem and leaves. Using a paring knife, cut around inside border of each half without cutting through rind. Carefully remove flesh from each half; set pineapple  halves aside. Remove and discard core from pineapple flesh; cut remaining flesh into cubes. Place in medium bowl with bananas, 1/4 cup (60 mL) of the granola, maple syrup and pumpkin pie spice."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Toss fruit mixture until well mixed; spoon into hollowed pineapple halves. Sprinkle remaining granola over top. Place hollowed pineapple halves on a baking sheet."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Bake in centre of preheated oven until fruit is slightly softened and granola on top is crisp, about 15 min."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Banana-Stuffed Roasted Pineapple"
                      }
                  },
                  "_score": 54.29,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/banana-stuffed-roasted-pineapple",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "",
                      "inactiveTimeIconUrl": "",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 5,
                      "skillLevel": "",
                      "totalTime": 25
                  },
                  "createdAt": 1587478844,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2020/06/banana-stuffed-roasted-pineapple.jpg",
                  "ingredients": [
                      {
                          "ingredient": "pineapple",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "bananas, peeled and thinly sliced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "+ 2 tbsp (30 mL) Compliments Balance Raisin Almond Granola Cereal",
                          "quantity": {
                              "imperial": "",
                              "metric": "60",
                              "value": "1/4"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Sensations by Compliments Pure Maple Syrup",
                          "quantity": {
                              "imperial": "",
                              "metric": "20",
                              "value": "4"
                          },
                          "unit": {
                              "imperial": "tsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "pumpkin pie spice",
                          "quantity": {
                              "imperial": "",
                              "metric": "2",
                              "value": "1/2"
                          },
                          "unit": {
                              "imperial": "tsp",
                              "metric": "mL",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Banana-Stuffed Roasted Pineapple made simple with real-world examples and clear insights. Learn how to apply this knowledge in practical situations.",
                  "metaKeywords": "",
                  "metaTitle": "Banana-Stuffed Roasted Pineapple | Sobeys Inc.",
                  "objectID": "56648",
                  "pageSlug": "banana-stuffed-roasted-pineapple",
                  "recipeCategories": [
                      "Meal Type",
                      "Quick & Easy Meals"
                  ],
                  "recipeTags": [
                      "Desserts",
                      "30 Minutes or Less",
                      "5 Ingredient Meals",
                      "Vegetarian"
                  ],
                  "servings": "Serves: 6",
                  "steps": [
                      "Preheat oven to 400°F (200°C).",
                      "Slice pineapple in half lengthwise, including the stem and leaves. Using a paring knife, cut around inside border of each half without cutting through rind. Carefully remove flesh from each half; set pineapple  halves aside. Remove and discard core from pineapple flesh; cut remaining flesh into cubes. Place in medium bowl with bananas, 1/4 cup (60 mL) of the granola, maple syrup and pumpkin pie spice.",
                      "Toss fruit mixture until well mixed; spoon into hollowed pineapple halves. Sprinkle remaining granola over top. Place hollowed pineapple halves on a baking sheet.",
                      "Bake in centre of preheated oven until fruit is slightly softened and granola on top is crisp, about 15 min."
                  ],
                  "tips": [
                      "To create some drama, forgo the baking and add some heat by flambéing the fruit. Omit granola from fruit mixture. Heat 1 tbsp (15 mL) butter and fruit mixture in medium skillet; sauté over medium heat until slightly softened. Pour in 2 tbsp (30 mL) fruit or nut liqueur, such as Triple Sec or Amarillo); slightly tip pan toward gas flame, if using gas stove. If using electric stove, use barbecue lighter to ignite liqueur. Let stand until flame goes out (when alcohol has burned off). Layer flambéed mixture and 1/4 cup (60 mL) granola in hollowed pineapple halves; sprinkle remaining 2 tbsp (30 mL) granola on top."
                  ],
                  "title": "Banana-Stuffed Roasted Pineapple",
                  "updatedAt": 1593660617,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Value Oatmeal Muffin Mix"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": " Compliments Organic Honey & Almond Granola Cereal, divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "low-fat vanilla yogourt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "honey"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "pinch of cinnamon"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "frozen Compliments Wild Blueberries"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat oven to 400°F (200°C). Grease or line 12 muffin cups with paper liners."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Using half the muffin mix (about 3 cups/450 g loosely packed), make muffins according to package directions. Gently stir 1 cup (250 mL) granola, yogourt and blueberries into batter."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Spoon batter into muffin cups, filling about two-thirds full. Top each muffin with 1½  tsp (7 mL) granola, approx. 1 tsp (5 mL) honey and a pinch of cinnamon. Bake in centre of oven for 18 to 20 min. or until toothpick inserted in centre comes out clean. Let cool in pan on wire rack for 5 min. Remove muffins from pan to cool completely."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Blueberry Muffins with Granola Topping"
                      }
                  },
                  "_score": 54.29,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/blueberry-muffins-with-granola-topping",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 30
                  },
                  "createdAt": 1587478638,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Blueberry_Muffins_with_Granola_Topping.jpg",
                  "ingredients": [
                      {
                          "ingredient": "Compliments Value Oatmeal Muffin Mix",
                          "quantity": {
                              "imperial": "",
                              "metric": "450",
                              "value": "½ "
                          },
                          "unit": {
                              "imperial": "pkg",
                              "metric": "g",
                              "value": null
                          }
                      },
                      {
                          "ingredient": " Compliments Organic Honey & Almond Granola Cereal, divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "250 mL + 75 mL",
                              "value": "1 cup + 6 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "low-fat vanilla yogourt",
                          "quantity": {
                              "imperial": "",
                              "metric": "125",
                              "value": "½ "
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "honey",
                          "quantity": {
                              "imperial": "",
                              "metric": "approx. 75",
                              "value": "approx .  1/3 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "pinch of cinnamon",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "frozen Compliments Wild Blueberries",
                          "quantity": {
                              "imperial": "",
                              "metric": "375",
                              "value": "1 ½ "
                          },
                          "unit": {
                              "imperial": "cups",
                              "metric": "mL",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Start your day with these fluffy blueberry muffins topped with a crunchy granola layer—sweet, satisfying, and perfect with your morning coffee.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "56457",
                  "pageSlug": "blueberry-muffins-with-granola-topping",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "Serves: 12",
                  "steps": [
                      "Preheat oven to 400°F (200°C). Grease or line 12 muffin cups with paper liners.",
                      "Using half the muffin mix (about 3 cups/450 g loosely packed), make muffins according to package directions. Gently stir 1 cup (250 mL) granola, yogourt and blueberries into batter.",
                      "Spoon batter into muffin cups, filling about two-thirds full. Top each muffin with 1½  tsp (7 mL) granola, approx. 1 tsp (5 mL) honey and a pinch of cinnamon. Bake in centre of oven for 18 to 20 min. or until toothpick inserted in centre comes out clean. Let cool in pan on wire rack for 5 min. Remove muffins from pan to cool completely."
                  ],
                  "tips": [
                      ""
                  ],
                  "title": "Blueberry Muffins with Granola Topping",
                  "updatedAt": 1741011726,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "coarse ground coffee (ground from 2 cups/500 mL whole coffee beans)\t"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "<strong>Tools:</strong>"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "glass pitcher (or measuring cup)\t"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "basket-style coffee filters\t"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "fine-mesh strainer"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Stir ground coffee with  4 cups (1 L) water in pitcher. Refrigerate 6 hr."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Line strainer with coffee filter and set over large bowl to catch liquid. Slowly pour cold brew mixture into lined strainer. As coffee filter gets filled with ground coffee and flow-through slows, discard clogged filter and replace with new one. Continue straining process until all cold brew mixture is filtered."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Store cold brew concentrate in refrigerator and use within 5 days. To prepare, mix 3 parts cold brew coffee concentrate with 1 part water, cream or milk. Sweeten to taste with choice of sweetener or simple syrup. Add ice."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Simple Syrup: In saucepan, stir 1 cup (250 mL) sugar with 1 cup (250 mL) water. Bring to boil over medium-high heat, stirring until sugar is dissolved, about 2 min. Cool to room temperature. Store in sealed jar in refrigerator. Makes 1 1/2 cups (375 mL) simple syrup."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Cold Brew Coffee"
                      }
                  },
                  "_score": 54.29,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/cold-brew-coffee",
                  "cooking": {
                      "inactiveTime": 360,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "chill-time-icon",
                      "inactiveTimeLabel": "Chill Time",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 375
                  },
                  "createdAt": 1587478245,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/10/Cold-Brew-Coffee-Still.jpg",
                  "ingredients": [
                      {
                          "ingredient": "coarse ground coffee (ground from 2 cups/500 mL whole coffee beans)\t",
                          "quantity": {
                              "imperial": "",
                              "metric": "425 mL",
                              "value": "1 ¾ cups\t"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "<strong>Tools:</strong>",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "glass pitcher (or measuring cup)\t",
                          "quantity": {
                              "imperial": "",
                              "metric": "2 L",
                              "value": "8 cups\t\t"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "basket-style coffee filters\t",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4-6"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "fine-mesh strainer",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Make this refreshing, smooth, cold brew coffee at home by following this simple recipe, which is ideal for cooling down and tasting coffee in a new way.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "56107",
                  "pageSlug": "cold-brew-coffee",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "4",
                  "steps": [
                      "Stir ground coffee with  4 cups (1 L) water in pitcher. Refrigerate 6 hr.",
                      "Line strainer with coffee filter and set over large bowl to catch liquid. Slowly pour cold brew mixture into lined strainer. As coffee filter gets filled with ground coffee and flow-through slows, discard clogged filter and replace with new one. Continue straining process until all cold brew mixture is filtered.",
                      "Store cold brew concentrate in refrigerator and use within 5 days. To prepare, mix 3 parts cold brew coffee concentrate with 1 part water, cream or milk. Sweeten to taste with choice of sweetener or simple syrup. Add ice.",
                      "Simple Syrup: In saucepan, stir 1 cup (250 mL) sugar with 1 cup (250 mL) water. Bring to boil over medium-high heat, stirring until sugar is dissolved, about 2 min. Cool to room temperature. Store in sealed jar in refrigerator. Makes 1 1/2 cups (375 mL) simple syrup."
                  ],
                  "tips": [
                      "To save time of grinding your own coffee, buy 1 3/4 cups (425 mL) coarsely ground coffee."
                  ],
                  "title": "Cold Brew Coffee",
                  "updatedAt": 1698731871,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "15.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": " Roma tomatoes"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Romaine Hearts"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "<a href='https://panache.ca/en/products/olive-oil-extra-virgin-500-ml/' target='_blank'>Panache First Cold-Pressed 100% Extra Virgin Olive Oil</a>"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "boneless skinless chicken thighs, cut into 1-inch pieces"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": " onion, chopped"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "salt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Compliments Unbleached Flour"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "spicy Buffalo-style chicken wing sauce"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "flour tortillas (soft taco size), warmed"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "<a href='https://www.compliments.ca/en/products/dressing-blue-cheese-475-ml/' target='_blank'>Compliments Blue Cheese Dressing</a>"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Cuisine Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Protein"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Quick & Easy Meals"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Lunch"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Dinner"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Mexican"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Chicken"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "30 Minutes or Less"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Core tomatoes and chop. Place them in a serving bowl. Chop lettuce and place it in another serving bowl. Set tomatoes and lettuce aside. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In a 12-inch nonstick frying pan, heat oil over medium high heat. Add chicken, onion, and salt to taste. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Cook, stirring often, until lightly browned and meat is no longer pink in center (cut to test), about 10 minutes. Drain off and discard anyexcess fat in pan."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Sprinkle flour over chicken and cook, stirring constantly, for 1 minute."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Add sauce to pan and mix well. (Note: if Buffalo-style sauce is too spicy,substitute any regular barbecue sauce.) Cook until sauce thickens slightlyand is heated through, about 1 minute. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Transfer chicken and sauce to a serving bowl. Arrange tortillas and dressing in separate serving containers."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Spoon meat onto tortillas and add tomatoes, lettuce, and dressing to taste. Wrap and eat."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Buffalo Chicken Soft Tacos"
                      }
                  },
                  "_score": 52.51,
                  "additionalKeywords": "[\"\"]",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/buffalo-chicken-soft-tacos",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": 10,
                      "prepTime": 15,
                      "skillLevel": "very easy",
                      "totalTime": 25
                  },
                  "createdAt": 1679654414,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/buffalo-chicken-soft-tacos.jpg",
                  "ingredients": [
                      {
                          "ingredient": " Roma tomatoes",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Compliments Romaine Hearts",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4 cups"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "<a href='https://panache.ca/en/products/olive-oil-extra-virgin-500-ml/' target='_blank'>Panache First Cold-Pressed 100% Extra Virgin Olive Oil</a>",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "boneless skinless chicken thighs, cut into 1-inch pieces",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "11/2 pounds "
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": " onion, chopped",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "salt",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Compliments Unbleached Flour",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1 tbsp"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "spicy Buffalo-style chicken wing sauce",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "1/4 cup"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "flour tortillas (soft taco size), warmed",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "8"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "<a href='https://www.compliments.ca/en/products/dressing-blue-cheese-475-ml/' target='_blank'>Compliments Blue Cheese Dressing</a>",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": ""
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Buffalo Chicken Soft Tacos combine heat and taste in a soft tortilla. Quick to prepare and delicious to eat. Make your new go-to recipe today!",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "108971",
                  "pageSlug": "buffalo-chicken-soft-tacos",
                  "recipeCategories": [
                      "Meal Type",
                      "Cuisine Type",
                      "Protein",
                      "Quick & Easy Meals"
                  ],
                  "recipeTags": [
                      "Lunch",
                      "Dinner",
                      "Mexican",
                      "Chicken",
                      "30 Minutes or Less"
                  ],
                  "servings": "Serves: 4",
                  "steps": [
                      "Core tomatoes and chop. Place them in a serving bowl. Chop lettuce and place it in another serving bowl. Set tomatoes and lettuce aside. ",
                      "In a 12-inch nonstick frying pan, heat oil over medium high heat. Add chicken, onion, and salt to taste. ",
                      "Cook, stirring often, until lightly browned and meat is no longer pink in center (cut to test), about 10 minutes. Drain off and discard anyexcess fat in pan.",
                      "Sprinkle flour over chicken and cook, stirring constantly, for 1 minute.",
                      "Add sauce to pan and mix well. (Note: if Buffalo-style sauce is too spicy,substitute any regular barbecue sauce.) Cook until sauce thickens slightlyand is heated through, about 1 minute. ",
                      "Transfer chicken and sauce to a serving bowl. Arrange tortillas and dressing in separate serving containers.",
                      "Spoon meat onto tortillas and add tomatoes, lettuce, and dressing to taste. Wrap and eat."
                  ],
                  "tips": [
                      ""
                  ],
                  "title": "Buffalo Chicken Soft Tacos",
                  "updatedAt": 1738755471,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "5.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Rainbow Heirloom Baby Carrots"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "walnut pieces"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "brown sugar"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "butter"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "garlic, minced"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "Thompson seedless raisins"
                              }
                          }
                      ],
                      "recipeCategories": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Type"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Quick & Easy Meals"
                          }
                      ],
                      "recipeTags": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Side Dishes"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "30 Minutes or Less"
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Bring a large pot of salted water to a boil. Add carrots and simmer until tender-crisp, 3 to 5 min. Drain well and keep warm. Meanwhile, toast nuts in a small, dry saucepan over medium-high heat, about 4 min. Transfer nuts to a small bowl. In the same saucepan, add sugar, butter, garlic and 1/4 cup (60 mL) water. Cook over medium-high heat and stir until butter and sugar have melted and garlic is fragrant, about 1 min. remove from heat."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Toss carrots with glaze and raisins to coat evenly. Transfer to serving dish and top with toasted walnuts."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Glazed Rainbow Carrots with Walnuts & Raisins"
                      }
                  },
                  "_score": 52.51,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/glazed-rainbow-carrots-with-walnuts-raisins",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 5,
                      "skillLevel": "very easy",
                      "totalTime": 20
                  },
                  "createdAt": 1587506879,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/10/glazed-rainbow-carrots-walnuts-raisins.jpg",
                  "ingredients": [
                      {
                          "ingredient": "Rainbow Heirloom Baby Carrots",
                          "quantity": {
                              "imperial": "",
                              "metric": "908",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "bags",
                              "metric": "g",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "walnut pieces",
                          "quantity": {
                              "imperial": "",
                              "metric": "125",
                              "value": "1/2"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "brown sugar",
                          "quantity": {
                              "imperial": "",
                              "metric": "125",
                              "value": "1/2"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "butter",
                          "quantity": {
                              "imperial": "",
                              "metric": "60",
                              "value": "1/4"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "garlic, minced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "cloves",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "Thompson seedless raisins",
                          "quantity": {
                              "imperial": "",
                              "metric": "125",
                              "value": "1/2"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Whip up this Glazed Rainbow Carrots with Walnuts & Raisins recipe as part of your Easter menu. Best of all, it's ready in under 30 minutes.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "58913",
                  "pageSlug": "glazed-rainbow-carrots-with-walnuts-raisins",
                  "recipeCategories": [
                      "Meal Type",
                      "Quick & Easy Meals"
                  ],
                  "recipeTags": [
                      "Side Dishes",
                      "30 Minutes or Less"
                  ],
                  "servings": "8",
                  "steps": [
                      "Bring a large pot of salted water to a boil. Add carrots and simmer until tender-crisp, 3 to 5 min. Drain well and keep warm. Meanwhile, toast nuts in a small, dry saucepan over medium-high heat, about 4 min. Transfer nuts to a small bowl. In the same saucepan, add sugar, butter, garlic and 1/4 cup (60 mL) water. Cook over medium-high heat and stir until butter and sugar have melted and garlic is fragrant, about 1 min. remove from heat.",
                      "Toss carrots with glaze and raisins to coat evenly. Transfer to serving dish and top with toasted walnuts."
                  ],
                  "tips": [
                      ""
                  ],
                  "title": "Glazed Rainbow Carrots with Walnuts & Raisins",
                  "updatedAt": 1738813195,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "canola oil"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "finely diced onion"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "peeled and grated fresh ginger"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "curry powder"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "ripe peaches, peeled, pitted and diced"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "sugar"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "salt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "non-fat plain Greek yogourt"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "fresh lime juice"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "boneless skinless chicken thighs "
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "In a skillet, heat oil over medium heat. Sauté onion, ginger and curry powder until onion has softened, about 5 min. Add peaches, sugar and salt; cook until peaches break down, about 5 min. Remove from heat and let cool. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Using an immersion blender, purée peach mixture. Add yogourt and lime juice; stir to blend, adding about 2 tbsp (30mL) water (if desired) to achieve runnier consistency."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat grill to medium-high. Brush all but 1/4 cup (60 mL) peach sauce on chicken thighs. Place chicken on greased grill; close lid and grill until chicken is cooked through, about 4 min. per side, basting twice with remaining peach sauce."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Grilled Chicken Thighs with Curried Peach Sauce"
                      }
                  },
                  "_score": 52.51,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/grilled-chicken-thighs-with-curried-peach-sauce",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 30
                  },
                  "createdAt": 1587478679,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Grilled-Chicken-Thighs-with-Curried-Peach-Sauce-cropped.jpg",
                  "ingredients": [
                      {
                          "ingredient": "canola oil",
                          "quantity": {
                              "imperial": "",
                              "metric": "15",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "tbsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "finely diced onion",
                          "quantity": {
                              "imperial": "",
                              "metric": "60",
                              "value": "1/4"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "peeled and grated fresh ginger",
                          "quantity": {
                              "imperial": "",
                              "metric": "30",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "tbsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "curry powder",
                          "quantity": {
                              "imperial": "",
                              "metric": "5",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "tsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "ripe peaches, peeled, pitted and diced",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "sugar",
                          "quantity": {
                              "imperial": "",
                              "metric": "7",
                              "value": "1 1/2"
                          },
                          "unit": {
                              "imperial": "tsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "salt",
                          "quantity": {
                              "imperial": "",
                              "metric": "2",
                              "value": "1/2"
                          },
                          "unit": {
                              "imperial": "tsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "non-fat plain Greek yogourt",
                          "quantity": {
                              "imperial": "",
                              "metric": "30",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "tbsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "fresh lime juice",
                          "quantity": {
                              "imperial": "",
                              "metric": "15",
                              "value": "1"
                          },
                          "unit": {
                              "imperial": "tbsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "boneless skinless chicken thighs ",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "Grilled chicken thighs served with a sweet and spicy curried peach sauce, offering a unique and flavorful combination for a memorable meal.",
                  "metaKeywords": "",
                  "metaTitle": "Grilled Chicken Thighs with Peach Sauce | Sobeys Inc.",
                  "objectID": "56497",
                  "pageSlug": "grilled-chicken-thighs-with-curried-peach-sauce",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "Serves: 4",
                  "steps": [
                      "In a skillet, heat oil over medium heat. Sauté onion, ginger and curry powder until onion has softened, about 5 min. Add peaches, sugar and salt; cook until peaches break down, about 5 min. Remove from heat and let cool. ",
                      "Using an immersion blender, purée peach mixture. Add yogourt and lime juice; stir to blend, adding about 2 tbsp (30mL) water (if desired) to achieve runnier consistency.",
                      "Preheat grill to medium-high. Brush all but 1/4 cup (60 mL) peach sauce on chicken thighs. Place chicken on greased grill; close lid and grill until chicken is cooked through, about 4 min. per side, basting twice with remaining peach sauce."
                  ],
                  "tips": [
                      "Dilute the peach sauce with a few tablespoons soy sauce and cider vinegar to create a flavourful curried salad dressing – perfect for quinoa salads or rice pilafs."
                  ],
                  "title": "Grilled Chicken Thighs with Curried Peach Sauce",
                  "updatedAt": 1740993465,
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "cooking": {
                          "prepTime": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "10.0"
                          },
                          "skillLevel": {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "very easy"
                          }
                      },
                      "description": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "ingredients": [
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "roasting potatoes "
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "olive oil, divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "each salt and pepper, divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "grated zucchini (about 2 medium zucchini)"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "fresh breadcrumbs"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "grated Parmesan cheese"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "cloves garlic, minced and divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "dried oregano leaves, divided"
                              }
                          },
                          {
                              "ingredient": {
                                  "matchLevel": "none",
                                  "matchedWords": [],
                                  "value": "1 whole Chicken"
                              }
                          }
                      ],
                      "steps": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Preheat oven to 400°F (200°C). Into a small roasting pan add quartered potatoes and toss with 1 tbsp (15 mL) oil and season with 1/4 tsp (1 mL) each salt and pepper. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Toss zucchini with breadcrumbs, Parmesan cheese, 2 tbsp (30 mL) olive oil, half the minced garlic, 1 tsp (5 mL) oregano, and 1/4 tsp (1 mL) each salt and pepper until well combined; set aside. Loosen the skin from the breast with your fingers and evenly stuff zucchini mixture under skin."
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Rub chicken all over with remaining oil. Add minced garlic to cavity and season cavity and chicken with remaining oregano, salt and pepper. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Tie legs together with butcher twine. Place chicken, breast side up, in roasting pan on top of potatoes and roast in lower third of oven for 70 to 80 min. or until meat thermometer inserted into thickest part of the inner thigh registers 185°F (85°C). "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Transfer chicken to serving platter or cutting board and tent with foil for 10 to 15 min. before removing string and slicing. Remove potatoes and keep warm. "
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Serve chicken and potatoes with strained pan drippings."
                          }
                      ],
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Zucchini & Parmesan-Stuffed Roast Chicken"
                      }
                  },
                  "_score": 52.51,
                  "additionalKeywords": "",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "canonicalUrl": "/recipes/zucchini-parmesan-stuffed-roast-chicken",
                  "cooking": {
                      "inactiveTime": null,
                      "inactiveTime2": null,
                      "inactiveTimeIcon2Url": "cook-time-icon",
                      "inactiveTimeIconUrl": "cook-time-icon",
                      "inactiveTimeLabel": "",
                      "inactiveTimeLabel2": "",
                      "marinateTime": null,
                      "prepTime": 10,
                      "skillLevel": "very easy",
                      "totalTime": 100
                  },
                  "createdAt": 1587477273,
                  "description": "",
                  "displayOnMobile": false,
                  "featured": false,
                  "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2021/06/ZucchiniParm.jpg",
                  "ingredients": [
                      {
                          "ingredient": "roasting potatoes ",
                          "quantity": {
                              "imperial": "",
                              "metric": "750",
                              "value": "1 1/2"
                          },
                          "unit": {
                              "imperial": "lb",
                              "metric": "g",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "olive oil, divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "60",
                              "value": "1/4"
                          },
                          "unit": {
                              "imperial": "cup",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "each salt and pepper, divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "7",
                              "value": "1 1/2"
                          },
                          "unit": {
                              "imperial": "tsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "grated zucchini (about 2 medium zucchini)",
                          "quantity": {
                              "imperial": "",
                              "metric": "550",
                              "value": "2 1/4"
                          },
                          "unit": {
                              "imperial": "cups",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "fresh breadcrumbs",
                          "quantity": {
                              "imperial": "",
                              "metric": "30",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "tbsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "grated Parmesan cheese",
                          "quantity": {
                              "imperial": "",
                              "metric": "45",
                              "value": "3"
                          },
                          "unit": {
                              "imperial": "tbsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "cloves garlic, minced and divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "",
                              "value": "4"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "dried oregano leaves, divided",
                          "quantity": {
                              "imperial": "",
                              "metric": "10",
                              "value": "2"
                          },
                          "unit": {
                              "imperial": "tsp",
                              "metric": "mL",
                              "value": null
                          }
                      },
                      {
                          "ingredient": "1 whole Chicken",
                          "quantity": {
                              "imperial": "",
                              "metric": "1.75 kg",
                              "value": "3 1/2 lb"
                          },
                          "unit": {
                              "imperial": "",
                              "metric": "",
                              "value": null
                          }
                      }
                  ],
                  "metaDescription": "A flavorful and easy-to-make roast chicken stuffed with zucchini and parmesan dish- Perfect for a cozy dinner or special occasion.",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "55609",
                  "pageSlug": "zucchini-parmesan-stuffed-roast-chicken",
                  "recipeCategories": [],
                  "recipeTags": [],
                  "servings": "Serves: 6",
                  "steps": [
                      "Preheat oven to 400°F (200°C). Into a small roasting pan add quartered potatoes and toss with 1 tbsp (15 mL) oil and season with 1/4 tsp (1 mL) each salt and pepper. ",
                      "Toss zucchini with breadcrumbs, Parmesan cheese, 2 tbsp (30 mL) olive oil, half the minced garlic, 1 tsp (5 mL) oregano, and 1/4 tsp (1 mL) each salt and pepper until well combined; set aside. Loosen the skin from the breast with your fingers and evenly stuff zucchini mixture under skin.",
                      "Rub chicken all over with remaining oil. Add minced garlic to cavity and season cavity and chicken with remaining oregano, salt and pepper. ",
                      "Tie legs together with butcher twine. Place chicken, breast side up, in roasting pan on top of potatoes and roast in lower third of oven for 70 to 80 min. or until meat thermometer inserted into thickest part of the inner thigh registers 185°F (85°C). ",
                      "Transfer chicken to serving platter or cutting board and tent with foil for 10 to 15 min. before removing string and slicing. Remove potatoes and keep warm. ",
                      "Serve chicken and potatoes with strained pan drippings."
                  ],
                  "tips": [
                      "This recipe is an excellent source of vitamin C and an excellent source of iron and fiber"
                  ],
                  "title": "Zucchini & Parmesan-Stuffed Roast Chicken",
                  "updatedAt": 1632268648,
                  "videoUrl": ""
              }
          ],
          "hitsPerPage": 30,
          "index": "dxp_recipes_en",
          "nbHits": 27,
          "nbPages": 1,
          "page": 0,
          "processingTimeMS": 2,
          "processingTimingsMS": {
              "_request": {
                  "roundTrip": 324
              },
              "afterFetch": {
                  "format": {
                      "highlighting": 2,
                      "total": 4
                  }
              },
              "getIdx": {
                  "load": {
                      "total": 1
                  },
                  "total": 1
              },
              "total": 3
          },
          "renderingContent": {
              "facetOrdering": {
                  "facets": {
                      "order": [
                          "recipeTags",
                          "recipeCategories"
                      ]
                  },
                  "values": {
                      "recipeCategories": {
                          "sortRemainingBy": "alpha"
                      },
                      "recipeTags": {
                          "sortRemainingBy": "alpha"
                      }
                  }
              }
          },
          "serverTimeMS": 15
      },
      "articles": {
          "exhaustive": {
              "nbHits": true,
              "typo": true
          },
          "exhaustiveNbHits": true,
          "exhaustiveTypo": true,
          "hits": [
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "How to make Chicken Stock"
                      },
                      "category": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "How Tos & Guides"
                          }
                      ],
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "how-to-make-chicken-stock"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "How to make Chicken Stock"
                      }
                  },
                  "_score": 85.03,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "",
                  "articleList": [
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2014/03/tips-for-a-tasty-st-patrick-day.jpg",
                          "postedDate": 1394409600,
                          "slug": "tips-for-a-tasty-st-patrick-s-day",
                          "title": "Tips for a Tasty St. Patrick’s Day",
                          "videoThumbnail": ""
                      }
                  ],
                  "articleType": "how-to",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2020/05/rich-chicken-stock.jpg",
                  "bannerText": "How to make Chicken Stock",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "articles/how-to-make-chicken-stock",
                  "category": [
                      "How Tos & Guides"
                  ],
                  "createdAt": 1742291768,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [
                      {
                          "bottomDescription": "",
                          "description": "<p>Rinse chicken with cold water and place in a large saucepan or stockpot. Add water and slowly bring to a boil over medium heat. Add onion, carrot, celery and other vegetables you have on hand. Reduce heat to low and simmer. For a clearer stock, use a ladle to skim the foam that rises to the surface.</p>",
                          "herotitle": "Fill the Pot.",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/how-to/how-to-make-chicken-stock-step-1.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": "",
                          "description": "<p>Place herbs – always include parsley, thyme, black peppercorns and bay leaves – and other spices you like in a cheesecloth pouch. Tie with kitchen twine, leaving one end of string long enough to tie to handle of saucepan. Stir in salt. Simmer stock, uncovered, with spice bundle immersed, for 3 hours, occasionally skimming the top.</p>",
                          "herotitle": "Add Herbs & Spices.",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/how-to/how-to-make-chicken-stock-step-2.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": "",
                          "description": "<p>Use a slotted spoon to remove chicken, vegetables and spice bundle to a fine-mesh strainer set over a large bowl. Pour stock through and allow to drain; don’t press down on the solids, as this can make the broth cloudy.</p>",
                          "herotitle": "Strain the Stock.",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/how-to/how-to-make-chicken-stock-step-3.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": "",
                          "description": "<p>If using right away, skim fat with a ladle or dip a paper towel onto the surface to absorb it and then discard. To remove fat from cold stock, place bowl of strained stock in a larger container filled with ice water. Stir to help release heat, and then refrigerate. Remove hardened layer of fat with a spoon or spatula. Otherwise, stock can be refrigerated for up to 3 days.</p>",
                          "herotitle": "Remove the Fat.",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/how-to/how-to-make-chicken-stock-step-4.jpg",
                          "imagePosition": "left"
                      }
                  ],
                  "heroTilesArticle": [
                      {
                          "description": "<p>Rinse chicken with cold water and place in a large saucepan or stockpot. Add water and slowly bring to a boil over medium heat. Add onion, carrot, celery and other vegetables you have on hand. Reduce heat to low and simmer. For a clearer stock, use a ladle to skim the foam that rises to the surface.</p>",
                          "heroBottomContent": null,
                          "heroHeaderContent": null,
                          "heroHeading": null,
                          "herotitle": "Fill the Pot.",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/how-to/how-to-make-chicken-stock-step-1.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Place herbs – always include parsley, thyme, black peppercorns and bay leaves – and other spices you like in a cheesecloth pouch. Tie with kitchen twine, leaving one end of string long enough to tie to handle of saucepan. Stir in salt. Simmer stock, uncovered, with spice bundle immersed, for 3 hours, occasionally skimming the top.</p>",
                          "heroBottomContent": null,
                          "heroHeaderContent": null,
                          "heroHeading": null,
                          "herotitle": "Add Herbs & Spices.",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/how-to/how-to-make-chicken-stock-step-2.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Use a slotted spoon to remove chicken, vegetables and spice bundle to a fine-mesh strainer set over a large bowl. Pour stock through and allow to drain; don’t press down on the solids, as this can make the broth cloudy.</p>",
                          "heroBottomContent": null,
                          "heroHeaderContent": null,
                          "heroHeading": null,
                          "herotitle": "Strain the Stock.",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/how-to/how-to-make-chicken-stock-step-3.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>If using right away, skim fat with a ladle or dip a paper towel onto the surface to absorb it and then discard. To remove fat from cold stock, place bowl of strained stock in a larger container filled with ice water. Stir to help release heat, and then refrigerate. Remove hardened layer of fat with a spoon or spatula. Otherwise, stock can be refrigerated for up to 3 days.</p>",
                          "heroBottomContent": null,
                          "heroHeaderContent": null,
                          "heroHeading": null,
                          "herotitle": "Remove the Fat.",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/how-to/how-to-make-chicken-stock-step-4.jpg",
                          "imagePosition": "left"
                      }
                  ],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "<h2><b>Master the Technique</b></h2>\n<p>These are the best steps for a comforting soup that always tastes like home.</p>\n",
                  "metaDescription": "<p>How to make Chicken Stock made simple with real-world examples and clear insights. Learn how to apply this knowledge in practical situations.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "How to make Chicken Stock | Sobeys Inc.",
                  "objectID": "f35f26ee-cdd9-445a-8429-844168cf067c",
                  "orderNow": "",
                  "pageSlug": "how-to-make-chicken-stock",
                  "postedBy": "",
                  "postedDate": 1384905600,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "Related Articles",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "How to make Chicken Stock",
                  "updatedAt": 1749962306,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Roast Fish and Mediterranean-Style Vegetables"
                      },
                      "category": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Planning"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Global Kitchen"
                          }
                      ],
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "beginners-guide-mediterranean-style-cooking"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Roast Fish and Mediterranean-Style Vegetables"
                      }
                  },
                  "_score": 63.75,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "",
                  "articleList": [
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2015/05/Chicken_Tikka_Masala.jpg",
                          "postedDate": 1424908800,
                          "slug": "aromatics-the-secret-flavour-booster",
                          "title": "Aromatics: The Secret Flavour Booster",
                          "videoThumbnail": ""
                      }
                  ],
                  "articleType": "how-to",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2017/01/Roast_Tilapia_Mediterranean_Vegetables_2487-2.jpg",
                  "bannerText": "Roast Fish and Mediterranean-Style Vegetables",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "articles/beginners-guide-mediterranean-style-cooking",
                  "category": [
                      "Meal Planning",
                      "Global Kitchen"
                  ],
                  "createdAt": 1742291770,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "<p>Mediterranean-style cooking is based on the cuisine of countries close to the Mediterranean Sea, and there’s an emphasis on fresh foods, simple preparation, and robust flavours. Here is a guide to the main ingredients, preparation and cooking tips, as well as delicious and authentic recipes everyone can master at home.</p>\n<h2><b>Main Ingredients</b></h2>\n<ul>\n<li><b>Fresh fruits and vegetables:&nbsp;</b>Some of the most popular vegetables include tomatoes, eggplant, artichokes, spinach, onions, mushrooms, olives, and okra. Salads are always on the menu.</li>\n<li><b>Other plant-based foods:&nbsp;</b>Beans, nuts, legumes, and whole grains are everyday staples.</li>\n<li><b>Olive oil:</b>&nbsp;An essential ingredient in cooking, olive oil is also used in dressings or drizzled over foods.</li>\n<li><b>Fish and seafood:&nbsp;</b>Favourites range from mildly sweet white fish like tilapia to more boldly flavoured shrimp and sardines.</li>\n<li><b>Meats and cheese:&nbsp;</b>Lamb, pork, and chicken, in smaller portions, are part of this cuisine. Recipes often call for small portions of flavourful cheeses such as feta and ricotta, too.</li>\n<li><b>Herbs:</b>&nbsp;Herbs like basil, oregano, thyme, rosemary, and mint help intensify the flavours of food. As a seasoning, herbs often replace salt, sugar, and additional fat.</li>\n</ul>\n<h3><b>Preparation Tips</b></h3>\n<p><b>Cooking</b></p>\n<ul>\n<li>Lemon juice is often used as the tenderizing ingredient in marinades for fish and meat.</li>\n<li>Grilling is a popular cooking method. When grilling outdoors, prevent sticking by making sure the grate is well oiled and piping hot before starting.</li>\n<li>Roast denser produce like root vegetables longer and at a lower temperature than those that contain a lot of moisture, such as eggplant and mushrooms.</li>\n<li>Pasta is always boiled “al dente,” which means it is tender but still firm to the bite.</li>\n</ul>\n<p><b>Flavouring</b></p>\n<ul>\n<li>Tossing vegetables in olive oil before roasting helps accentuate robust flavours.</li>\n<li>Match herbs to meats and fish. Rosemary and mint enhance the natural flavours of lamb and pork. Thyme, cilantro and basil complement chicken and shellfish. Dill helps balance the flavours of fish.</li>\n<li>Dried herbs can withstand heat and are often used in soups, stews and sauces.</li>\n<li>A sprinkle of feta cheese can add depth to almost any recipe.</li>\n<li>A drizzle of olive oil and fresh garlic will help to blend the flavours of assorted vegetables with meat, fish and cheese.</li>\n</ul>\n<p><b>Serving</b></p>\n<ul>\n<li>Serve fresh bread with a small plate of olive oil for dipping.</li>\n<li>Salads are a tasty way to serve an array of vegetables all at once. Drizzle olive oil on top for a yummy boost, or add chickpeas and lentils for a legume fix.</li>\n<li>Classic Mediterranean-inspired sauces include&nbsp;<a href=\"/en/recipes/tzatziki/\" target=\"_self\" rel=\"noopener noreferrer\">tzatziki</a>&nbsp;made with yogurt, cucumber and dill.</li>\n</ul>\n<h3><b>Recipes to try:</b></h3>\n<ul>\n<li><a href=\"/en/recipes/roast-fish-mediterranean-inspired-vegetables/\" target=\"_self\" rel=\"noopener noreferrer\">Roast Fish &amp; Mediterranean style Vegetables</a></li>\n<li><a href=\"/en/recipes/feta-stuffed-grape-leaves/\" target=\"_self\" rel=\"noopener noreferrer\">Feta Stuffed Grape Leaves</a></li>\n<li><a href=\"/en/recipes/caramelized-onion-anchovy-olive-flatbread/\" target=\"_self\" rel=\"noopener noreferrer\">Caramelized Onion, Anchovy &amp; Olive Flatbread</a></li>\n<li><a href=\"/en/recipes/mediterranean-grilled-portobello-mushroom-caps/\" target=\"_self\" rel=\"noopener noreferrer\">Mediterranean inspired Grilled Portobello Mushroom Caps</a></li>\n<li><a href=\"/en/recipes/goat-cheese-sundried-tomato-stuffed-chicken-rolls/\" target=\"_self\" rel=\"noopener noreferrer\">Goat Cheese &amp; Sundried Tomato-Stuffed Chicken Rolls</a></li>\n<li><a href=\"/en/recipes/mediterranean-tilapia-sauteed-spinach/\" target=\"_self\" rel=\"noopener noreferrer\">Mediterranean Style Tilapia with Sautéed Spinach</a></li>\n<li><a href=\"/en/recipes/mediterranean-shrimp-with-feta-cheese/\" target=\"_self\" rel=\"noopener noreferrer\">Mediterranean Shrimp with Feta Cheese</a></li>\n<li><a href=\"/en/recipes/easy-mediterranean-sardine-spread/\" target=\"_self\" rel=\"noopener noreferrer\">Easy Mediterranean Sardine Spread</a></li>\n<li><a href=\"/en/recipes/grilled-koftas-with-lemon-mint/\" target=\"_self\" rel=\"noopener noreferrer\">Grilled Koftas with Lemon &amp; Mint</a></li>\n<li><a href=\"/en/recipes/mediterranean-chicken-spaghetti/\" target=\"_self\" rel=\"noopener noreferrer\">Mediterranean inspired Chicken Spaghetti</a></li>\n</ul>\n",
                  "metaDescription": "",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "a5657b4e-ee66-4dd0-b9f2-e25ee81b799c",
                  "orderNow": "",
                  "pageSlug": "beginners-guide-mediterranean-style-cooking",
                  "postedBy": "",
                  "postedDate": 1483401600,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "Related Articles",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Roast Fish and Mediterranean-Style Vegetables",
                  "updatedAt": 1746726119,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Your Superfood Produce Shopping List"
                      },
                      "category": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "How Tos & Guides"
                          }
                      ],
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "your-superfood-produce-shopping-list"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Your Superfood Produce Shopping List"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "",
                  "articleList": [
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2014/03/lead-image-spring-fling-.jpg",
                          "postedDate": 1395100800,
                          "slug": "host-a-spring-fling",
                          "title": "Host a Spring Fling!",
                          "videoThumbnail": ""
                      }
                  ],
                  "articleType": "product-list",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2015/05/superfood-shopping-list.jpg",
                  "bannerText": "Your Superfood Produce Shopping List",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "articles/your-superfood-produce-shopping-list",
                  "category": [
                      "How Tos & Guides"
                  ],
                  "createdAt": 1742291782,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "<h3><b>Pomegranates</b></h3>\n<p><i>Crack one open to release the ruby-red jewels</i></p>\n<p>Sweet-tart juice bursts from the thick-skinned&nbsp;pomegranate’s&nbsp;seeds as they pop in your mouth. This fruit is a source of potassium and vitamin C, which supports healthy teeth, bones and gums. Use pomegranate seeds in cocktails and salads for extra sparkle.</p>\n<h3><b>Tomatoes</b></h3>\n<p><i>The flavour-packed stars of our favourite dishes</i></p>\n<p>Firm-fleshed with a paper-thin skin and edible seeds, ripe&nbsp;tomatoes&nbsp;burst with intense, tangy flavour. They’re delicious raw, or as the base of cooked stews and sauces. Tomato sauces and purées are a source of the antioxidant lycopene, vitamin C and potassium. “Research suggests that eating lycopene-rich foods may reduce risk of cancer, heart disease and age-related eye disorders,” says Hogger.</p>\n<h3><b>Cherries</b></h3>\n<p><i>Snack on this plump, juicy and intensely sweet stone fruit</i></p>\n<p>You get a heady burst of sweetness when you sink your teeth into lush&nbsp;cherries. These deep-red gems add rich flavour to desserts and make a surprisingly delicious garnish on a cheese plate. Cherries are a source of potassium, which may lower blood pressure. They’re also a source of fibre and magnesium, which is said to boost metabolism.</p>\n<h3><b>Squash</b></h3>\n<p><i>A sweet-tasting gourd that stores well in the pantry</i></p>\n<p>It's not just for Halloween and Thanksgiving—you can enjoy the mildly sweet flavour of squash all year round. Roast the bright orange insides to bring out their nutty sweetness, or add diced squash to a comforting stew for a cosy one-pot dinner. Eat squash for its potassium, which may reduce the risk of high blood pressure, and beta-carotene, which has been linked to cancer prevention.</p>\n<h3><b>Tangerines</b></h3>\n<p><i>Eat this sweet citrus as a peel-and-go snack</i></p>\n<p>Every segment of a tangerine is bursting with tangy juice. Use tangerines in salads or toss them together with crunchy leafy greens, nuts and your favourite salad dressing. They’re a fun partner for sharp cheeses, too. Or pack a few in your bag to munch while you’re out and about. Tangerines are high in vitamin C, which helps support healthy teeth, bones and skin.</p>\n<h3><b>Carrots</b></h3>\n<p><i>Chomp on this super-crunchy root veggie</i></p>\n<p>Sweet, earthy and satisfyingly crisp,&nbsp;carrots&nbsp;bring family-friendly flavour and vibrant colour to the table. Roasted, sautéed, steamed or raw: There are multiple ways to serve up these humble, good-for-you roots. They’re high in vitamin A and one of the richest dietary sources of beta carotene, which is good news for your bones, teeth and eyes.</p>\n<h3><b>Yellow Peppers</b></h3>\n<p><i>Add colour to stir-fries with this crispy veg</i></p>\n<p>We know the yellow&nbsp;pepper&nbsp;is technically a fruit, but it’s best served in green salads or savoury dishes. Try it diced in salsa, stuffed with grains and baked, or sliced for a crudités platter. Peppers are high in vitamin C and are a source of potassium, a mineral that’s linked to a reduced risk of stroke and heart disease.</p>\n<h3><b>Lemons</b></h3>\n<p><i>Kick up everyday dishes with a squeeze of this super-sour citrus</i></p>\n<p>Lemon&nbsp;packs a pucker-worthy punch in everything from soft drinks to cheesecake. Slice one into wedges to flavour white fish or a classic cocktail. We like whisking fresh lemon juice with olive oil for a quick salad dressing. Lemons are rich in vitamin C, a dietary antioxidant that’s essential to bone, tooth and gum health.</p>\n<h3><b>Peas</b></h3>\n<p><i>These tiny green gems pop with mild sweetness</i></p>\n<p>Starchy, comforting and fun to pile on your fork,&nbsp;peas&nbsp;are the side-dish soul mates of mashed potatoes and meat pies or fried fish. Toss them into stir-fries, or simply eat them fresh from the pod. They’re a source of eyesight-supporting beta carotene, as well as potassium, a mineral linked to a reduced risk of high blood pressure.</p>\n<h3><b>Kale</b></h3>\n<p><i>A leafy-green nutritional powerhouse</i></p>\n<p>Kale&nbsp;is the rugged, crimp-leafed cousin of the cabbage. Serve it up raw or steamed, or as the star ingredient in your green smoothies or juice. Tip: Before serving it in a salad, give the leaves a good massage with dressing to soften the texture&nbsp;. Kale is a source of beta carotene, potassium, vitamin K and vitamin A. In addition to those nutrients and vitamins, kale is a source of “antioxidants which are associated with reduced risk of cancer,” says Hogger.</p>\n<h3><b>Lime</b></h3>\n<p><i>This feisty citrus adds bite to sweet and savoury dishes</i></p>\n<p>Lime&nbsp;juice and zest add tangy punch to a variety of dishes, including juices, cakes and pitcher drinks. Lime wheels make a pretty garnish, too—try mixing them with orange and lemon slices to pep up plain water. This fruit is a source of vitamin C, an antioxidant.</p>\n<h3><b>Blueberries</b></h3>\n<p><i>Toss these deep-blue jewels in your yogourt or cereal</i></p>\n<p>Blueberries are little balls of sweet-tart goodness—both in taste and health benefits. Blitz and blend them into smoothies, or add them to pancakes and spinach salads for a pop of colour. We snack on a handful when we’re feeling peckish for a treat that’s also a source of fibre. “The blue colour of blueberries is a result of anthocyanins, a type of antioxidant,” says Hogger. “Studies have shown many health benefits associated with consumption of anthocyanins, including improved vision, reduced risk for cancer and heart disease, and prevention of age-related declines in cognitive function.”</p>\n<h3><b>Prunes</b></h3>\n<p><i>These sweet, sticky treats are also guilt-free</i></p>\n<p>Prunes are actually dried plums. They’re plump, chewy and most at home in fruitcake, oatmeal, stuffings and lamb dishes. Not only do they add a decadent richness, but they also provide nutrients such as potassium, magnesium, phosphorous and beta carotene.</p>\n<h3><b>Eggplant</b></h3>\n<p><i>A mildly smoky flavour that tastes dreamy in dips</i></p>\n<p>Underneath their gorgeous deep-purple skins, eggplants are spongy and filled with tiny seeds. Best baked or pan-fried, these relatives of the potato love to be paired with Parmesan, goat cheese and tomatoes. Eggplants are a source of potassium, which may help lower blood pressure, and they’re low in sodium, too.</p>\n<p><b>Related recipes for this article:</b></p>\n<ul>\n<li><a href=\"/recipes/citrus-pomegranate-beef-salad/\" target=\"_self\" rel=\"noopener noreferrer\">Citrus &amp; Pomegranate Beef Salad</a></li>\n<li><a href=\"/recipes/cherry-sauce-over-chicken/\" target=\"_self\" rel=\"noopener noreferrer\">Cherry Sauce Chicken</a></li>\n<li><a href=\"/recipes/braised-pearl-onions-with-peas-bacon/\" target=\"_self\" rel=\"noopener noreferrer\">Braised Pearl Onions with Peas &amp; Bacon</a></li>\n<li><a href=\"/recipes/ratatouille-tarts/\" target=\"_self\" rel=\"noopener noreferrer\">Ratatouille Tarts</a></li>\n</ul>\n",
                  "metaDescription": "<p>Understand Your Superfood Produce Shopping List with clear guidance and essential insights. Ideal for learners seeking practical tips and simplified learning.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Your Superfood Produce Shopping List | Sobeys Inc.",
                  "objectID": "edf946e4-bfaf-4830-ac6d-1a2ce710855f",
                  "orderNow": "",
                  "pageSlug": "your-superfood-produce-shopping-list",
                  "postedBy": "",
                  "postedDate": 1739750400,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "Related Articles",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Your Superfood Produce Shopping List",
                  "updatedAt": 1749892704,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Paving the Way for Eco-Friendly Aquaculture: Sustainable Blue Atlantic Salmon"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "sustainable-blue-atlantic-salmon"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Sustainable Blue Atlantic Salmon"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "",
                  "articleList": [
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/ask-us-seafood.jpg",
                          "postedDate": 1651708800,
                          "slug": "ask-us-seafood",
                          "title": "Ask us anything: The Seafood Dept. edition",
                          "videoThumbnail": ""
                      },
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/PanFried_Salmon_Portions_Lentil_Salad_Garlic_Parsley_sob.jpg",
                          "postedDate": 1443139200,
                          "slug": "know-your-seafood",
                          "title": "Know Your Seafood",
                          "videoThumbnail": ""
                      },
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2014/06/Seafood_Wild-Pacific-Salmon-cropped-.jpg",
                          "postedDate": 1402704000,
                          "slug": "7-reasons-to-eat-more-seafood",
                          "title": "7 Reasons to Eat more Seafood",
                          "videoThumbnail": ""
                      }
                  ],
                  "articleType": "product-list",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/articles/product-list/atlantic-salmon-banner.jpg",
                  "bannerText": "Paving the Way for Eco-Friendly Aquaculture: Sustainable Blue Atlantic Salmon",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "",
                  "category": [],
                  "createdAt": 1748861686,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "<p>Are you looking for an option that has minimal impact on fish populations and the environment?</p>\n<p>With Sustainable Blue, salmon lovers can enjoy sustainably farmed salmon that are raised without added antibiotics or growth hormones. Learn more about Sustainable Blue, their land-based closed-loop system, and why supporting practices promoting a healthier future for both seafood lovers and our oceans is important.</p>\n",
                  "metaDescription": "<p>Discover what makes Sustainable Blue Atlantic Salmon important and how to apply it. This guide offers practical advice and real-life use cases.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Sustainable Blue Atlantic Salmon | Sobeys Inc.",
                  "objectID": "d301acc8-e02d-45e1-b2bc-0412923f6726",
                  "orderNow": "",
                  "pageSlug": "sustainable-blue-atlantic-salmon",
                  "postedBy": "",
                  "postedDate": 1750048334,
                  "productList": [
                      {
                          "description": "<p>Sustainable Blue is a pioneering fishery in Nova Scotia, raising salmon in a land-based, closed-loop system. Their Recirculating Aquaculture System helps create a sustainable habitat for raising salmon, with no discharge into oceans, no antibiotics and no growth hormones. This innovative approach helps remove the environmental impacts typically associated with salmon farming, while delivering flavourful fish with a taste and texture rival to wild-caught Atlantic salmon. Learn more about Sustainable Blue and their practices on&nbsp;<a href=\"https://ourpart.ca/articles/sustainable-blue-thoughtfully-raising-salmon/\" target=\"_blank\" class=\"underline_text\">OurPart.</a></p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/sustainable-blue.jpg",
                          "productTitle": "What is Sustainable Blue?",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Closed-loop farming is a sustainable and innovative solution to help meet the growing global demand for seafood without depleting our natural marine ecosystems. This advanced aquaculture method is designed to mimic natural ecosystems in a self-contained environment.</p><p>In a closed-loop system, water is continuously recirculated through a series of filters to create a clean and controlled habitat for raising fish. By operating entirely on land, closed-loop farming helps eliminate the environmental risks often associated with traditional open-net ocean farming, such as pollution, fish escapes and threats to wild populations.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/closed-loop-farming.jpg",
                          "productTitle": "What is Closed-Loop Farming?",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Water farming involves raising fish in net pens or cages placed in oceans or lakes. On the other hand, land farming involves raising fish in a closed and controlled environment. Since these systems operate on land, they help eliminate risks like fish escapes, diseases spreading to wild populations and damage to marine habitats. It allows better management of conditions like water quality, feeding and temperature.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/water-farming.jpg",
                          "productTitle": "What’s the Difference Between Land Farming and Water Farming?",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Farmed salmon offers a consistent and sustainable alternative to wild-caught salmon. Modern farming methods, like land-based or closed-loop systems, help ensure quality fish are raised in controlled environments without antibiotics or exposure to environmental contaminants.</p><p>In contrast, wild-caught salmon relies on natural fish populations, which can fluctuate and are often subject to overfishing. Choosing sustainably-farmed salmon, like the <a href=\"https://ourpart.ca/articles/what-is-ocean-wise/\" target=\"_blank\" rel=\"noopener\" class=\"underline_text\">Ocean Wise Seafood</a> &nbsp;from Sustainable Blue, supports sustainable practices while helping to reduce pressure on wild fish stocks.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/farmed-salmon.jpg",
                          "productTitle": "Wild Caught Vs. Farmed Salmon",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Sustainable fishing helps ensure that our seafood is harvested in ways that maintain healthy fish populations and protect marine ecosystems for the future. Supporting these practices is essential in helping to preserve ocean health and ensuring long-term access to seafood resources.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/sustainable-fishing.jpg",
                          "productTitle": "The Importance of Sustainable Fishing",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      }
                  ],
                  "recipeList": [],
                  "relatedArticles": "Related Articles",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Sustainable Blue Atlantic Salmon",
                  "updatedAt": 1750048334,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Hack the holidays with these 5 cake mix marvels!"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "hack-the-holidays-cake-mix-hacks"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Hack the holidays with these 5 cake mix marvels!"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "<p>Take a box of Compliments baking mix and you’ve got more than just cake! From our brownie shortbread bars to our chocolate-cranberry dump cake to our lemon-cranberry squares, we’ve simplified and hacked your holiday dessert repertoire to make you look like a genius. These five fabulous recipes will cap off your holiday get-together in style. Your secret’s safe with us!</p>\n",
                  "articleList": [],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Lemon-Cranberry-Squares.jpg",
                  "bannerText": "Hack the holidays with these 5 cake mix marvels!",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "",
                  "category": [],
                  "createdAt": 1748324909,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [
                      {
                          "bottomDescription": null,
                          "description": "<p>There’s nothing more comforting or easier than a dump cake, a magical combination of a boxed cake mix and fruit filling (in this case, cranberry sauce) that you usually layer into a baking dish and bake. Couldn’t be simpler—and the other upside is, it’s delicious!</p><p>Compliments Whole Berry Cranberry Sauce + Compliments Frozen Cranberries + Compliments Gluten-Free Chocolate Cake Mix + melted butter + Compliments Whipped Topping or Compliments Vanilla Ice Cream + chocolate shavings</p><p>How to make: Add 348 mL can Compliments Whole Berry Cranberry Sauce to buttered 13 x 9-in. (3 L) glass baking dish, spreading evenly to edges. Scatter 2 cups (500 mL) thawed Compliments Frozen Cranberries over top. Evenly sprinkle 400 g box Compliments Gluten-Free Chocolate Cake Mix over top. Pour ½ cup (125 mL) melted butter over top, covering as much cake mix as possible. Bake at 175°C (350°F) until mostly dry on top and bubbly around edges, about 30 min. Let cool for at least 10 min. before serving. Garnish with chocolate shavings, if desired. Serve warm or at room temperature with Compliments Whipped Topping or Compliments Vanilla Ice Cream.</p>",
                          "herotitle": "Chocolate-Cranberry Dump Cake",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/Chocolate-Cranberry-Dump-Cake.jpg",
                          "imagePosition": "top"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>If you’ve had those holiday “crack” cookies made with soda crackers and chocolate, you’ll love this cake mix brownie that’s hacked with our brownie mix and toffee bits. Takes the brownie to a whole new dimension!</p><p>Compliments Deluxe Brownie Mix + Compliments Soda Crackers + toffee bits + melted butter</p><p>How to make: Prepare 432 g box Compliments Deluxe Brownie Mix according to package directions; add one-third batter to parchment paper–lined 8-in. (2 L) square cake pan, spreading evenly to edges. Arrange 9 Compliments Soda Crackers over top; sprinkle with 2 tbsp (30 mL) toffee bits. Repeat layering, ending with batter; crumble 6 Compliments Soda Crackers over top. Brush crackers with melted butter; sprinkle more toffee bits over top. Bake according to package directions.</p>",
                          "herotitle": "Crack Brownies",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2024/11/Crack-Brownies.jpg",
                          "imagePosition": "top"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>A take on a British classic, updated with our Compliments Banana Bread Baking Mix, Compliments Dulce de Leche Spread, and sliced bananas. We think these look lovely in individual glasses, or you can make a big batch in a trifle bowl for family festivities.</p><p>Compliments Banana Bread Baking Mix + Compliments Dulce de Leche Spread + sliced bananas + unsweetened whipped cream + chocolate coated digestive cookies</p><p>Prepare and bake 500 g box Compliments Banana Bread Baking Mix according to package directions. Cut half of banana bread into ¾-in. (2 cm) cubes. To assemble trifle, alternate layers of Compliments Dulce de Leche, banana bread cubes, sliced bananas and unsweetened whipped cream in individual glasses or a large trifle bowl. Cover and refrigerate for at least 2 hr. Just before serving, coarsely crumble chocolate-topped digestive cookies over top.</p>",
                          "herotitle": "Banana Bread Banoffee Trifle",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2024/11/Banana-Bread-Banoffee-Trifle.jpg",
                          "imagePosition": "top"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Take a traditional lemon square and give it a very merry twist using Compliments Organic 100% Cranberry Juice. These pink-hued bars dusted with icing sugar sure will be your new holiday favourites!</p><p>Compliments Organic 100% Cranberry Juice + Compliments Lemon Square Mix + icing sugar + fresh mint leaves</p><p>How to make: In saucepan over high heat, boil 1 cup (250 mL) Compliments Organic 100% Cranberry Juice until reduced to ¼ cup (60 mL), about 25 min; pour into measuring cup and place in freezer to cool. Prepare and bake crust from 500 g box Compliments Lemon Square Mix according to package directions. Meanwhile, prepare filling mix according to package directions, substituting water with cranberry juice reduction; skim off any foam. Pour filling over hot crust; bake according to package directions. Let cool completely before cutting into bars. Sift icing sugar over top; garnish with mint leaves, if desired.</p>",
                          "herotitle": "Lemon-Cranberry Squares",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/11/Lemon-Cranberry-Squares.jpg",
                          "imagePosition": "top"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>This brownie-cookie hybrid (a.k.a. a brookie) gets the most delicious shortcut with our Compliments Shortbread Cookie Baking Mix and Compliments Deluxe Brownie Mix. You’ve created an easy indulgence before you know it!</p><p>Compliments Shortbread Cookie Baking Mix + butter + Compliments Deluxe Brownie Mix</p><p>Prepare half 500 g box Compliments Shortbread Cookie Baking Mix with 6 tbsp (90 mL) butter. (Reserve remaining half for another use.) Press into buttered and parchment paper–lined 8-in. (2 L) square cake pan. Bake at 165°C (325°F) for 20 min. Meanwhile, prepare 432 g box Compliments Deluxe Brownie Mix according to package directions; pour over hot shortbread. Increase oven temperature to 175°C (350°F); bake until toothpick inserted 1 in. (2.5 cm) from edge of pan comes out with a few moist crumbs clinging, about 30 min. Let cool completely before cutting into bars.</p>",
                          "herotitle": "Brownie Shortbread Bars",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/Brownie-Shortbread-Bars.jpg",
                          "imagePosition": "top"
                      }
                  ],
                  "heroTilesArticle": [
                      {
                          "description": "<p>There’s nothing more comforting or easier than a dump cake, a magical combination of a boxed cake mix and fruit filling (in this case, cranberry sauce) that you usually layer into a baking dish and bake. Couldn’t be simpler—and the other upside is, it’s delicious!</p><p>Compliments Whole Berry Cranberry Sauce + Compliments Frozen Cranberries + Compliments Gluten-Free Chocolate Cake Mix + melted butter + Compliments Whipped Topping or Compliments Vanilla Ice Cream + chocolate shavings</p><p>How to make: Add 348 mL can Compliments Whole Berry Cranberry Sauce to buttered 13 x 9-in. (3 L) glass baking dish, spreading evenly to edges. Scatter 2 cups (500 mL) thawed Compliments Frozen Cranberries over top. Evenly sprinkle 400 g box Compliments Gluten-Free Chocolate Cake Mix over top. Pour ½ cup (125 mL) melted butter over top, covering as much cake mix as possible. Bake at 175°C (350°F) until mostly dry on top and bubbly around edges, about 30 min. Let cool for at least 10 min. before serving. Garnish with chocolate shavings, if desired. Serve warm or at room temperature with Compliments Whipped Topping or Compliments Vanilla Ice Cream.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Chocolate-Cranberry Dump Cake",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/Chocolate-Cranberry-Dump-Cake.jpg",
                          "imagePosition": "top"
                      },
                      {
                          "description": "<p>If you’ve had those holiday “crack” cookies made with soda crackers and chocolate, you’ll love this cake mix brownie that’s hacked with our brownie mix and toffee bits. Takes the brownie to a whole new dimension!</p><p>Compliments Deluxe Brownie Mix + Compliments Soda Crackers + toffee bits + melted butter</p><p>How to make: Prepare 432 g box Compliments Deluxe Brownie Mix according to package directions; add one-third batter to parchment paper–lined 8-in. (2 L) square cake pan, spreading evenly to edges. Arrange 9 Compliments Soda Crackers over top; sprinkle with 2 tbsp (30 mL) toffee bits. Repeat layering, ending with batter; crumble 6 Compliments Soda Crackers over top. Brush crackers with melted butter; sprinkle more toffee bits over top. Bake according to package directions.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Crack Brownies",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2024/11/Crack-Brownies.jpg",
                          "imagePosition": "top"
                      },
                      {
                          "description": "<p>A take on a British classic, updated with our Compliments Banana Bread Baking Mix, Compliments Dulce de Leche Spread, and sliced bananas. We think these look lovely in individual glasses, or you can make a big batch in a trifle bowl for family festivities.</p><p>Compliments Banana Bread Baking Mix + Compliments Dulce de Leche Spread + sliced bananas + unsweetened whipped cream + chocolate coated digestive cookies</p><p>Prepare and bake 500 g box Compliments Banana Bread Baking Mix according to package directions. Cut half of banana bread into ¾-in. (2 cm) cubes. To assemble trifle, alternate layers of Compliments Dulce de Leche, banana bread cubes, sliced bananas and unsweetened whipped cream in individual glasses or a large trifle bowl. Cover and refrigerate for at least 2 hr. Just before serving, coarsely crumble chocolate-topped digestive cookies over top.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Banana Bread Banoffee Trifle",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2024/11/Banana-Bread-Banoffee-Trifle.jpg",
                          "imagePosition": "top"
                      },
                      {
                          "description": "<p>Take a traditional lemon square and give it a very merry twist using Compliments Organic 100% Cranberry Juice. These pink-hued bars dusted with icing sugar sure will be your new holiday favourites!</p><p>Compliments Organic 100% Cranberry Juice + Compliments Lemon Square Mix + icing sugar + fresh mint leaves</p><p>How to make: In saucepan over high heat, boil 1 cup (250 mL) Compliments Organic 100% Cranberry Juice until reduced to ¼ cup (60 mL), about 25 min; pour into measuring cup and place in freezer to cool. Prepare and bake crust from 500 g box Compliments Lemon Square Mix according to package directions. Meanwhile, prepare filling mix according to package directions, substituting water with cranberry juice reduction; skim off any foam. Pour filling over hot crust; bake according to package directions. Let cool completely before cutting into bars. Sift icing sugar over top; garnish with mint leaves, if desired.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Lemon-Cranberry Squares",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/11/Lemon-Cranberry-Squares.jpg",
                          "imagePosition": "top"
                      },
                      {
                          "description": "<p>This brownie-cookie hybrid (a.k.a. a brookie) gets the most delicious shortcut with our Compliments Shortbread Cookie Baking Mix and Compliments Deluxe Brownie Mix. You’ve created an easy indulgence before you know it!</p><p>Compliments Shortbread Cookie Baking Mix + butter + Compliments Deluxe Brownie Mix</p><p>Prepare half 500 g box Compliments Shortbread Cookie Baking Mix with 6 tbsp (90 mL) butter. (Reserve remaining half for another use.) Press into buttered and parchment paper–lined 8-in. (2 L) square cake pan. Bake at 165°C (325°F) for 20 min. Meanwhile, prepare 432 g box Compliments Deluxe Brownie Mix according to package directions; pour over hot shortbread. Increase oven temperature to 175°C (350°F); bake until toothpick inserted 1 in. (2.5 cm) from edge of pan comes out with a few moist crumbs clinging, about 30 min. Let cool completely before cutting into bars.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Brownie Shortbread Bars",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/Brownie-Shortbread-Bars.jpg",
                          "imagePosition": "top"
                      }
                  ],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Discover what makes Hack the holidays with these 5 cake mix marvels! important and how to apply it. This guide offers practical advice and real-life use cases.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Hack the holidays with these 5 cake mix marvels! | Sobeys Inc.",
                  "objectID": "c60b1b13-87bc-468d-bd1b-3adb5adbad70",
                  "orderNow": "",
                  "pageSlug": "hack-the-holidays-cake-mix-hacks",
                  "postedBy": "",
                  "postedDate": 1749956613,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Hack the holidays with these 5 cake mix marvels!",
                  "updatedAt": 1749956613,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Five Budget-friendly Thanksgiving Dinner Menus"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "easy-elegant-thanksgiving-dinner-menus"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Five Budget-friendly Thanksgiving Dinner Menus"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "<p>Hosting Thanksgiving dinner can add up quickly. But we’ve got five, budget-friendly Thanksgiving dinner menu ideas to keep your family and wallet happy. From an easy Thanksgiving dinner for a crowd, to a Thanksgiving menu for two, and a vegetarian Thanksgiving menu that everyone can enjoy, we’ve got you covered.</p>\n<h2>1. Classic Thanksgiving Dinner for a Crowd</h2>\n<p>If you’re hosting a big group and looking to cover off all the Thanksgiving dinner classics without breaking the bank, this menu is for tailor made for you. From a whole&nbsp;<a href=\"/recipes/ultimate-roast-turkey/\">roasted turkey</a>, a selection of easy sides&nbsp;including cranberry sauce, potatoes and roasted veggies, and a traditional pumpkin pie for dessert, this meal more than satisfies.</p>\n<h2>2. Thanksgiving Dinner for Two</h2>\n<p>Just you and your special someone celebrating this year? This calls for smaller quantities of Thanksgiving dinner favourites including a flavourful Compliments Boneless Turkey Roast with Traditional Cranberry Stuffing, our Bakery Dept.’s pull apart rolls, tasty sides like this&nbsp;<a href=\"/recipes/acorn-squash-with-harvest-rice-stuffing/\">stuffed acorn squash</a>, a quick side salad, and an easy&nbsp;<a href=\"/recipes/walnut-bread-pudding-two/\">Walnut Bread Pudding for Two</a>&nbsp;to cap off the meal.</p>\n<h2>3. “Anything But Turkey” Thanksgiving Dinner</h2>\n<p>You like to give thanks but without the turkey on Thanksgiving. We hear you. We’ve got fully cooked, hickory smoked honey spiral hams,&nbsp;beef roasts, Cornish hens , salmon roasts, and even delicious&nbsp;<a href=\"/recipes/zucchini-parmesan-stuffed-roast-chicken/\">chicken recipes</a>&nbsp;if you prefer to keep the budget in check. Pair with a fabulous whole&nbsp;<a href=\"/recipes/roasted-cauliflower-with-sage-blue-cheese/\">roasted Cauliflower</a>&nbsp;with sage and blue cheese, a&nbsp;<a href=\"/recipes/sweet-potato-rice-pilaf/\">Sweet Potato Rice Pilaf</a>, and a Bakery Dept. prepared apple pie a la mode for a meal to remember. Serve a festive Compliments Cranberry Ginger Ale Flavour Soda to get you in the spirit!</p>\n<h2>4. Vegetarian Thanksgiving Menu</h2>\n<p>We’ve got a complete Thanksgiving menu for vegetarians and omnivores alike that’s sure to please. Let’s start with a&nbsp;<a href=\"/recipes/baked-brie-with-spiced-nuts-apricot-jam/\">Baked Brie</a>&nbsp;Cheese with Spiced Nuts &amp; Apricot Jam, a main of&nbsp;<a href=\"/recipes/vegetarian-sweet-potato-shepherd-s-pie/\">Vegetarian Sweet Potato Shepherd’s Pie</a>, paired with a&nbsp;<a href=\"/recipes/crisper-chopped-salad-tahini-dressing/\">Crisper Salad with Tahini Dressing</a>, and for a sweet finish, these&nbsp;<a href=\"/recipes/pumpkin-swirl-cheesecake-squares/\">Pumpkin Swirl Cheesecake Squares</a>. Don’t blame us if they want seconds!</p>\n<h2>5. Vegan Thanksgiving Menu</h2>\n<p>Start off with a crowd-pleasing, economical&nbsp;<a href=\"/recipes/classic-hummus-dip/\">Classic Hummus</a>&nbsp;with toasted pita chips or these&nbsp;<a href=\"/recipes/roasted-cajun-chickpeas-2/\">Roasted Cajun Chickpeas</a>&nbsp;to get the festivities started. For your main, serve this&nbsp;<a href=\"/recipes/vegan-bolognese-lasagna/\">Vegan Bolognese Lasagna&nbsp;</a>and fancy it up with the addition of Compliments Plant-Based Simulated Beef Meatballs. Enjoy with a side of flavourful&nbsp;<a href=\"/recipes/roasted-beets-greens-salad/\">Roasted Beets &amp; Greens Salad</a>&nbsp;and some&nbsp;<a href=\"/recipes/chinese-style-greens/\">Chili-Garlic Wilted Greens</a>. For dessert, you can’t go wrong with a beautiful and delicious&nbsp;<a href=\"/recipes/vegan-lemon-meringue-pie/\">Vegan Lemon Meringue Pie</a>&nbsp;(the meringue is made with chickpea water or aquafaba!). Not only it is a showstopper, but it also tastes fabulous too!</p>\n",
                  "articleList": [],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2022/08/budget-friendly-thanksgiving-dinner-menus.jpg",
                  "bannerText": "Five Budget-friendly Thanksgiving Dinner Menus",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "",
                  "category": [],
                  "createdAt": 1748324909,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Discover what makes Five Budget-friendly Thanksgiving Dinner Menus important and how to apply it. This guide offers practical advice and real-life use cases.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Five Budget-friendly Thanksgiving Dinner Menus | Sobeys Inc.",
                  "objectID": "af2cf1ac-b730-4aac-bb25-1ea2b38be01d",
                  "orderNow": "",
                  "pageSlug": "easy-elegant-thanksgiving-dinner-menus",
                  "postedBy": "",
                  "postedDate": 1749792149,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Five Budget-friendly Thanksgiving Dinner Menus",
                  "updatedAt": 1749792149,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Cheese Spotlight"
                      },
                      "category": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "How Tos & Guides"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Entertaining"
                          }
                      ],
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "cheese-101"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Cheese 101"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "",
                  "articleList": [
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2013/10/Cheese-Opener-.jpg",
                          "postedDate": 1380672000,
                          "slug": "prepare-the-perfect-cheese-board",
                          "title": "Prepare the Perfect Cheeseboard",
                          "videoThumbnail": ""
                      },
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2014/10/cheeseboard-.jpg",
                          "postedDate": 1414108800,
                          "slug": "a-cheeseboard-for-every-party",
                          "title": "A Cheeseboard for Every Party",
                          "videoThumbnail": ""
                      }
                  ],
                  "articleType": "product-list",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/articles/product-list/chesse_101.jpg",
                  "bannerText": "Cheese Spotlight",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "",
                  "category": [
                      "How Tos & Guides",
                      "Entertaining"
                  ],
                  "createdAt": 1748861686,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "<p>Welcome to your ultimate guide to cheese! Whether you’re a seasoned cheese connoisseur or just dipping your toes into the world of cheese, this guide is packed with everything you need to know. Discover the secrets behind the perfect charcuterie board, learn how to make cheese the star of the grill and get inspired to experiment with new textures and tastes! Let’s dive in!</p>\n",
                  "metaDescription": "",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "addc421a-231a-4cb9-9587-dd0e875483e7",
                  "orderNow": "",
                  "pageSlug": "cheese-101",
                  "postedBy": "",
                  "postedDate": 1748927526,
                  "productList": [
                      {
                          "description": "<span data-metadata=\"&lt;!--(figmeta)eyJmaWxlS2V5IjoiRDJsRUZiSHhMTTFiWGt3S2F3SjJ3TyIsInBhc3RlSUQiOjUyNTE2OTMwNiwiZGF0YVR5cGUiOiJzY2VuZSJ9Cg==(/figmeta)--&gt;\"></span><span data-buffer=\"&lt;!--(figma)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(/figma)--&gt;\"></span><p>A well-curated charcuterie board is always a crowd-pleaser at any gathering, whether it’s a dinner party or a cozy night in. To create a balanced and delicious board, focus on variety. Choose cheeses with different textures and flavours and don’t be afraid to incorporate cheeses made from different milks for a wider range of tastes. For example, pair a creamy brie with hard-aged cheeses like Parmigiano Reggiano or Grana Padano, and add a crumbly Pecorino Romano for a salty kick. We recommend letting your cheeses sit at room temperature for about 30 minutes before serving to enhance their flavours. For more charcuterie board tips and inspiration, check out our comprehensive&nbsp;<a href=\"/articles/how-to-build-best-charcuterie-board/\" class=\"underline_text\">charcuterie board guide!</a></p>",
                          "productHeaderConetnt": "",
                          "productHeading": "What cheeses do I need for a charcuterie board?",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/charcuterie_board.jpg",
                          "productTitle": "",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<span data-metadata=\"&lt;!--(figmeta)eyJmaWxlS2V5IjoiRDJsRUZiSHhMTTFiWGt3S2F3SjJ3TyIsInBhc3RlSUQiOjkyNDUwNjk0NCwiZGF0YVR5cGUiOiJzY2VuZSJ9Cg==(/figmeta)--&gt;\"></span><p>Italy is known for their architecture, history, and cheese! Italian cheeses are world renowned and offer a variety of flavours and textures.</p><ul><li><strong>Grana Padano:</strong>&nbsp;With origins in Northern Italy, this cheese has a nutty and slightly sweet flavour.</li><li><strong>Parmigiano Reggiano:</strong>&nbsp;A popular cheese, this has bold and savoury flavours.</li><li><strong>Pecorino Romano:</strong>&nbsp;Often made with sheep’s milk, it offers a buttery texture and tangy flavour profile.</li><li><strong>Provolone Valpadana:</strong>&nbsp;A semi-hard cheese that originates from the Campania region in Italy and has a full bodied flavour with a hint of spice.</li></ul>",
                          "productHeaderConetnt": "",
                          "productHeading": "A guide to Italian cheese",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/italian_heese.jpg",
                          "productTitle": "",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Cheese classifications help us understand the wide variety of cheeses available. From texture and milk type to aging process and moisture content, there are many ways to classify cheese. These categories give us insight into the cheese’s origin and unique characteristics, making it easier to choose the right cheese for your needs. Understanding these distinctions is the first step in appreciating cheese like a true connoisseur.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "Understanding cheese classifications",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/cheese_clarification.jpg",
                          "productTitle": "",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Protected Designation of Origin, or PDO, is a label given to certain European cheeses to certify their quality, tradition and origin. Cheeses with a PDO label are made in a specific region using traditional methods and ingredients unique to that area. For example, Parmigiano Reggiano can only be produced in certain provinces of Italy.</p><p><strong>Tip:</strong>&nbsp;Look for DOP or Denominazione Di Origine Protetta in Italian and AOP or Appellation d’Origine Protégée in French.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "",
                          "productTitle": "What is the significance of PDO designation on cheese?",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Grilling cheeses are in a category of their own, known for their ability to hold shape even when exposed to high heat. Unlike most cheeses, grilling varieties are lower in moisture and higher in protein, making them ideal for frying or grilling.</p><p>When grilling cheese, preheat your pan or grill to medium-high heat to prevent sticking. Avoid overcooking as grilling cheeses are best when they’re golden on the outside and soft, and gooey on the inside. Some popular grilling cheeses include halloumi, provolone, queso fresco and saganaki.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "Grilling Cheese Tips",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/cheese_tips.jpg",
                          "productTitle": "",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      }
                  ],
                  "recipeList": [],
                  "relatedArticles": "Related Articles",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Cheese 101",
                  "updatedAt": 1748927526,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Your guide to whipped dressing and mayo"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "your-guide-to-whipped-dressing-and-mayo"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Your guide to whipped dressing and mayo"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "<p>Take your mayo or whipped dressing beyond a simple sandwich. Think next-level corn on the cob toppings, mock hollandaise or the secret to perfect grilled cheese sandwiches.</p>\n",
                  "articleList": [],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/articles/compliments/01-complimentswebsite-summer-article-whippedmayo-heroimage-d-2.jpg",
                  "bannerText": "Your guide to whipped dressing and mayo",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "articles/your-guide-to-whipped-dressing-and-mayo",
                  "category": [],
                  "createdAt": 1743435313,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [
                      {
                          "bottomDescription": null,
                          "description": "<h3>Try on grilled cheese</h3><p>Spread whipped dressing or mayonnaise instead of butter on the outside of your grilled cheese before it hits the pan, and be rewarded with perfectly cripsy, evenly browned results.</p><h3>Swap into cake mixes</h3><p>Replace the oil in your cake mix with whipped dressing or mayonnaise for a luxurious, extra-moist effect. (Keep in mind the added sugar in whipped dressing, so you might want to adjust other sweetener quantities.)</p><h3 class=\"__web-inspector-hide-shortcut__\">Brush on fish or chicken</h3><p>Brush whipped dressing over corn after grilling instead of butter. Sprinkle with chili powder, chopped cilantro, a squeeze of lime and a crumbling of cotija or feta cheese, for a Mexican street food twist on a classic.</p><h3>corn on the cob</h3><p>Add a squeeze of lemon juice and a tiny bit of Dijon mustard and milk to your mayonnaise or whipped dressing and you’ve got an easy hack for hollandaise. Hello easy-prep Eggs Benny brunches.</p><h3>Try in mock hollandaise</h3><p>Replace the oil in your cake mix with whipped dressing or mayonnaise for a luxurious, extra-moist effect. (Keep in mind the added sugar in whipped dressing, so you might want to adjust other sweetener quantities.)</p>",
                          "herotitle": "Cool condiments",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/02-complimentswebsite-summer-article-whippedmayo-producthero-desktop-scaled.jpg",
                          "imagePosition": "right"
                      }
                  ],
                  "heroTilesArticle": [
                      {
                          "description": "<h3>Try on grilled cheese</h3><p>Spread whipped dressing or mayonnaise instead of butter on the outside of your grilled cheese before it hits the pan, and be rewarded with perfectly cripsy, evenly browned results.</p><h3>Swap into cake mixes</h3><p>Replace the oil in your cake mix with whipped dressing or mayonnaise for a luxurious, extra-moist effect. (Keep in mind the added sugar in whipped dressing, so you might want to adjust other sweetener quantities.)</p><h3 class=\"__web-inspector-hide-shortcut__\">Brush on fish or chicken</h3><p>Brush whipped dressing over corn after grilling instead of butter. Sprinkle with chili powder, chopped cilantro, a squeeze of lime and a crumbling of cotija or feta cheese, for a Mexican street food twist on a classic.</p><h3>corn on the cob</h3><p>Add a squeeze of lemon juice and a tiny bit of Dijon mustard and milk to your mayonnaise or whipped dressing and you’ve got an easy hack for hollandaise. Hello easy-prep Eggs Benny brunches.</p><h3>Try in mock hollandaise</h3><p>Replace the oil in your cake mix with whipped dressing or mayonnaise for a luxurious, extra-moist effect. (Keep in mind the added sugar in whipped dressing, so you might want to adjust other sweetener quantities.)</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Cool condiments",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/02-complimentswebsite-summer-article-whippedmayo-producthero-desktop-scaled.jpg",
                          "imagePosition": "right"
                      }
                  ],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Explore Your guide to whipped dressing and mayo through this helpful guide. Learn key concepts, actionable strategies, and beginner-friendly explanations.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Your guide to whipped dressing and mayo | Sobeys Inc.",
                  "objectID": "ad0b8e2d-176b-4c3f-8bb9-1c38deaaccc5",
                  "orderNow": "",
                  "pageSlug": "your-guide-to-whipped-dressing-and-mayo",
                  "postedBy": "",
                  "postedDate": 1749892850,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Your guide to whipped dressing and mayo",
                  "updatedAt": 1749892850,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Thanksgiving Essentials"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "thanksgiving-essentials"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Thanksgiving Essentials"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "<p>We all deserve a stress-free holiday. Plan for it with our list of essentials, and you'll be ready to put together a wonderful Thanksgiving dinner for family and friends.&nbsp;We’ve got you covered with plenty of ideas to help set a delicious holiday table.</p>\n",
                  "articleList": [
                      {
                          "image": "/content/dam/empire/sobeys/assets/articles/compliments/3-ways-with_mixed-nuts.jpg",
                          "postedDate": 0,
                          "slug": "holiday-snack-party-ideas",
                          "title": "Snack party ideas",
                          "videoThumbnail": ""
                      },
                      {
                          "image": "/content/dam/empire/sobeys/assets/articles/compliments/thanksgiving-essentials.jpg",
                          "postedDate": 1719964800,
                          "slug": "essentials-for-back-to-school",
                          "title": "Essentials for Back to School",
                          "videoThumbnail": ""
                      },
                      {
                          "image": "/content/dam/empire/sobeys/assets/articles/compliments/Dips-usage.jpg",
                          "postedDate": 1692403200,
                          "slug": "10-ways-to-use-your-dips",
                          "title": "10 ways to use your dips",
                          "videoThumbnail": ""
                      }
                  ],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/articles/compliments/thanksgiving-essentials.jpg",
                  "bannerText": "Thanksgiving Essentials",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "articles/thanksgiving-essentials",
                  "category": [],
                  "createdAt": 1743435311,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [
                      {
                          "bottomDescription": null,
                          "description": "<div class=\"fl-module fl-module-rich-text fl-node-ntsob3j7ifxv content-btr\" data-node=\"ntsob3j7ifxv\"><div class=\"fl-module-content fl-node-content\" style=\"box-sizing: border-box; margin: 0px;\"><div><p>Start things off with one or more simple snacks. It could be a bowl of mixed nuts, skewered meatballs with your choice of sauce, or an irresistible crowd-favourite: the shrimp ring!</p></div></div></div><div data-node=\"q3ut7re4ldmg\"><div><div><ul><li>Compliments Italian-Style Meatballs 680 g</li><li>Naturally Simple Frozen Shrimp Ring Pacific White 26/30 With Sauce 312 g</li><li>Compliments Deluxe Mixed Nuts</li></ul></div></div></div>",
                          "herotitle": "1. Appetizers",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/appetizers.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<div data-node=\"jqdv9o1cfzex\"><div><div><p>Our mains, sides and sauces are here to help. With our green beans, mashed potatoes and a savoury turkey roast, it’s easy to serve up a delicious holiday meal.</p></div></div></div><div data-node=\"lbf3owhpvtck\"><div><div><ul><li>Compliments Boneless Turkey Roast with Cranberry Stuffing&nbsp;1 kg</li><li>Compliments Turkey Gravy 284 mL</li><li>Compliments Whole Cranberry Sauce 348 mL</li><li>Compliments Naturally Simple Original Mashed Potatoes 680 g</li><li>Compliments Green Beans 340 g</li></ul></div></div></div>",
                          "herotitle": "2. Mains",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/mains.jpg",
                          "imagePosition": "right"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<div data-node=\"5tf7wx2lkyjs\"><div><div><p>Love to bake? So do we! With the variety of products available, it’s simple to whip up something homemade.</p></div></div></div><div data-node=\"ub8hwlz5xrm1\"><div><div><ul><li>Pie Shells 285 g</li><li>Graham Pie Crust 170 g</li><li>Chocolate Crumb Pie Shell 170 g</li><li>Cherry Pie Filling 540 ml</li><li>Pure Pumpkin 398 ml</li><li>Apple Pie Filling 540 ml</li><li>Chopped Walnuts 100 g</li><li>Chopped Peanuts 100 g</li></ul></div></div></div>",
                          "herotitle": "3. Baking Essentials",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/baking-essentials.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<div data-node=\"6l8xhnj09aq1\"><div><div><p>No time to bake? No problem. There’s a wide range of prepared desserts to choose from for the family to enjoy.</p></div></div></div><div data-node=\"7r1utxbkczvd\"><div><div><ul><li>Pumpkin Pie 9-inch 900 g</li><li>Apple Crumble Pie 9-inch 1 kg</li><li>Pecan Pie 9-inch 900 g</li><li>Jumbleberry Pie 9-inch 1 kg</li><li>Apple Pie 9-inch 1 kg</li></ul></div></div></div>",
                          "herotitle": "4. Prepared Desserts",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/prepared-desserts.jpg",
                          "imagePosition": "right"
                      }
                  ],
                  "heroTilesArticle": [
                      {
                          "description": "<div class=\"fl-module fl-module-rich-text fl-node-ntsob3j7ifxv content-btr\" data-node=\"ntsob3j7ifxv\"><div class=\"fl-module-content fl-node-content\" style=\"box-sizing: border-box; margin: 0px;\"><div><p>Start things off with one or more simple snacks. It could be a bowl of mixed nuts, skewered meatballs with your choice of sauce, or an irresistible crowd-favourite: the shrimp ring!</p></div></div></div><div data-node=\"q3ut7re4ldmg\"><div><div><ul><li>Compliments Italian-Style Meatballs 680 g</li><li>Naturally Simple Frozen Shrimp Ring Pacific White 26/30 With Sauce 312 g</li><li>Compliments Deluxe Mixed Nuts</li></ul></div></div></div>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "1. Appetizers",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/appetizers.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<div data-node=\"jqdv9o1cfzex\"><div><div><p>Our mains, sides and sauces are here to help. With our green beans, mashed potatoes and a savoury turkey roast, it’s easy to serve up a delicious holiday meal.</p></div></div></div><div data-node=\"lbf3owhpvtck\"><div><div><ul><li>Compliments Boneless Turkey Roast with Cranberry Stuffing&nbsp;1 kg</li><li>Compliments Turkey Gravy 284 mL</li><li>Compliments Whole Cranberry Sauce 348 mL</li><li>Compliments Naturally Simple Original Mashed Potatoes 680 g</li><li>Compliments Green Beans 340 g</li></ul></div></div></div>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "2. Mains",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/mains.jpg",
                          "imagePosition": "right"
                      },
                      {
                          "description": "<div data-node=\"5tf7wx2lkyjs\"><div><div><p>Love to bake? So do we! With the variety of products available, it’s simple to whip up something homemade.</p></div></div></div><div data-node=\"ub8hwlz5xrm1\"><div><div><ul><li>Pie Shells 285 g</li><li>Graham Pie Crust 170 g</li><li>Chocolate Crumb Pie Shell 170 g</li><li>Cherry Pie Filling 540 ml</li><li>Pure Pumpkin 398 ml</li><li>Apple Pie Filling 540 ml</li><li>Chopped Walnuts 100 g</li><li>Chopped Peanuts 100 g</li></ul></div></div></div>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "3. Baking Essentials",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/baking-essentials.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<div data-node=\"6l8xhnj09aq1\"><div><div><p>No time to bake? No problem. There’s a wide range of prepared desserts to choose from for the family to enjoy.</p></div></div></div><div data-node=\"7r1utxbkczvd\"><div><div><ul><li>Pumpkin Pie 9-inch 900 g</li><li>Apple Crumble Pie 9-inch 1 kg</li><li>Pecan Pie 9-inch 900 g</li><li>Jumbleberry Pie 9-inch 1 kg</li><li>Apple Pie 9-inch 1 kg</li></ul></div></div></div>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "4. Prepared Desserts",
                          "imagePath": "/content/dam/empire/sobeys/assets/articles/compliments/prepared-desserts.jpg",
                          "imagePosition": "right"
                      }
                  ],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Everything you need to know about Thanksgiving Essentials, explained simply. Get expert insights, practical examples, and useful applications.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Thanksgiving Essentials | Sobeys Inc.",
                  "objectID": "ac13594b-a262-4648-b408-bb833faf073c",
                  "orderNow": "",
                  "pageSlug": "thanksgiving-essentials",
                  "postedBy": "",
                  "postedDate": 1750048948,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "Related Articles",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Thanksgiving Essentials",
                  "updatedAt": 1750048948,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Five Christmas dinner menus for all your get-togethers"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "christmas-dinner-menus"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Five Christmas dinner menus for all your get-togethers"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "<p>For all the ways you celebrate over the holidays, we’ve got a holiday menu worth gathering friends and family for. We’ve assembled some of our favourites which include a traditional roast Christmas dinner menu complete with all the fixings, a vegetarian menu that omnivores will devour, and a seafood feast to ring in the new year. All you have to do is pick your favourite, invite your loved ones, and get set to make memories.</p>\n<h2>Classic Roast Turkey Dinner With all the Fixings</h2>\n<p>It doesn’t get more traditional than roast turkey, but there’s a reason it’s a time-honoured favourite. Use our&nbsp;<a href=\"/roast-calculator.html\" target=\"_self\" rel=\"noopener noreferrer\">Roast Calculator</a>&nbsp;to determine how much turkey you’ll need along with our Ultimate Roast Turkey&nbsp;<a href=\"/recipes/ultimate-roast-turkey/\" target=\"_self\" rel=\"noopener noreferrer\">recipe</a>. And don’t forget to make the gravy! Follow our classic gravy&nbsp;<a href=\"/recipes/classic-turkey-gravy/\" target=\"_self\" rel=\"noopener noreferrer\">recipe</a>&nbsp;or level up with our Herbed Turkey&nbsp;<a href=\"/recipes/herbed-turkey-gravy/\" target=\"_self\" rel=\"noopener noreferrer\">Gravy</a>; both require just a few easy-to-follow steps. To round out the menu, choose flavourful sides like&nbsp;<a href=\"/recipes/cheddar-garlic-mashed-potatoes/\" target=\"_self\" rel=\"noopener noreferrer\">Cheddar &amp; Garlic Mashed Potatoes</a>&nbsp;or&nbsp;<a href=\"/recipes/dried-plum-and-citrus-stuffing/\" target=\"_self\" rel=\"noopener noreferrer\">Dried Plum &amp; Citrus Stuffing</a>. Start this holiday meal with a velvety squash soup. Make your&nbsp;<a href=\"/recipes/butternut-squash-soup/\" target=\"_self\" rel=\"noopener noreferrer\">own</a>&nbsp;or opt for our delicious&nbsp;<a href=\"https://panache.ca/en/products/autumn-harvest-butternut-squash-soup-625-ml/\">Panache Autumn Harvest Butternut Squash Soup</a>. Add extra flavour and texture with&nbsp;<a href=\"/articles/tips-to-make-your-favourite-soups-even-better/\" target=\"_self\" rel=\"noopener noreferrer\">inspired garnishes</a>: Think croutons, fresh herbs or spiced seeds – and don’t forget the classic&nbsp;<a href=\"/recipes/honey-sweetened-cranberry-sauce/\" target=\"_self\" rel=\"noopener noreferrer\">cranberry sauce</a>. To close the meal: pie. Try a Compliments Pecan, Mincemeat or Classic Northern Spy Apple. Or take one of each if you’re hosting a crowd and go à la mode with some Panache Mistletoe Wish Ice Cream. Bon appétit!</p>\n<p>Pair with: With roast turkey, try a dry Riesling, Gewurztraminer, Gamay or Pinot Noir. For a zero-alcohol option, enjoy chilled sparkling apple cider.</p>\n<h2>Italian-Inspired Vegetarian Holiday Menu</h2>\n<p>An easy vegetarian dinner menu suits many holiday occasions and this one delivers with a touch of amore. The bonus: pasta dinners can quickly be made elegant and special. Rana Ricotta and Spinach Filled Ravioli dressed with olive oil, herbs and Parmigiano Reggiano is simple yet delicious. Or dress it up with a light toss of tomato sauce. If you’ve got the time, risotto is a beloved option for many vegetarians. With its rich umami flavour and creaminess, our Forest Mushroom and Spinach Risotto&nbsp;<a href=\"/recipes/forest-mushroom-and-spinach-risotto/\" target=\"_self\" rel=\"noopener noreferrer\">recipe</a>&nbsp;makes for a satisfying main, just substitute with vegetable broth. Serve with mixed greens or an arugula salad on the side with a grating fresh Parmigiano. For dessert: Keep it Italian-style with a&nbsp;<a href=\"https://panache.ca/en/products/dessert-tiramisu-650-g/\">Panache Tiramisu</a>&nbsp;and after-dinner biscotti with espresso or coffee.</p>\n<p>Pair with: Try a crisp Sauvignon Blanc with herby pasta or a Chardonnay with creamy risotto. Medium-bodied red wines pair well with pasta in light tomato sauces: Try a Chianti, Primitivo or Rhone blend.</p>\n<h2>Holiday Seafood Feast</h2>\n<p>Start your seafood feast with fresh oysters, if you need a little help in the shucking department check out this handy 101&nbsp;<a href=\"https://www.youtube.com/watch?v=HVDQ1RFcLP4\">video</a>. Go for a timeless mignonette vinaigrette or go retro with&nbsp;<a href=\"/recipes/classic-oysters-rockefeller/\" target=\"_self\" rel=\"noopener noreferrer\">Classic Oysters Rockefeller</a>. Then comes the pièce-de-résistance: steamed lobsters served with a&nbsp;<a href=\"/recipes/grilled-lobster-with-caper-gremolata/\" target=\"_self\" rel=\"noopener noreferrer\">Caper Gremolata Sauce</a>, baked potatoes (or&nbsp;<a href=\"/recipes/classic-scalloped-potatoes/\" target=\"_self\" rel=\"noopener noreferrer\">Classic Scalloped Potatoes</a>), and sautéed green beans with a pat of tarragon butter. Don’t forget an oh-so-satisfying Compliments Garlic Bread. You probably won’t be able to tackle dessert for a couple of hours but when you do, go with holiday cookies like our Panache Belgian Biscuit Collection or our Panache Raspberry-Flavoured White Chocolate Shortbread cookies alongside coffee and tea, which can also be pulled out as a midnight dessert course if you’re serving this seafood menu for New Year’s Eve!</p>\n<p>Pair with: A crisp, dry sparkling wine is always a great match for oyster and lobster. Its bubbles are synonymous with any festive occasion.</p>\n<h2>Holiday Brunch Menu</h2>\n<p>A leisurely brunch is a much-loved holiday tradition. A brunch favourite,&nbsp;<a href=\"https://www.sobeys.com/en/articles/eggs-benny-recipes/\">Eggs Benedict</a>, is always a must-have. Add fluffy pancakes or waffles to broaden the menu, and you’ve got a mid-day feast. Instead of peameal, swap it out with perfectly smoked ham or bacon (try the Panache Spiral Sliced Ham and Compliments Naturally Smoked Peppered Bacon). This ham and bacon teams deliciously with mini quiches too. Compliments Tater Treats make for a quick and easy homemade hash alternative on a busy morning-after, with a fresh salad on the side. Bright watercress with a simple dressing or a salad loaded with fruit and crunch like our&nbsp;<a href=\"/recipes/pomegranate-fennel-orange-salad/\" target=\"_self\" rel=\"noopener noreferrer\">Pomegranate, Fennel &amp; Orange Salad</a>&nbsp;hits the right note.</p>\n<p>Pair with: Bellinis and Mimosas to help make brunch even more special. Start with peach purée or orange juice and top with sparkling wine, or use soda water for festive&nbsp;<a href=\"/recipes/fresh-peach-bellini/\" target=\"_self\" rel=\"noopener noreferrer\">zero-alcohol Bellinis and Mimosas</a>.</p>\n<h2>Stress-Free Menu for a Holiday Buffet</h2>\n<p>Buffet is the way to go when you want to host over the holidays but keep it casual. Offer a variety of dishes by choosing three easy mains with a meat, fish and a vegetarian option. A winning trio is a boneless leg of lamb, roast salmon and an irresistible mac n’ cheese. Add a big leafy&nbsp;<a href=\"/recipes/leafy-herb-salad/\" target=\"_self\" rel=\"noopener noreferrer\">salad</a>&nbsp;and a couple of fresh sides like our&nbsp;<a href=\"/recipes/parsley-lemon-tabbouleh/\" target=\"_self\" rel=\"noopener noreferrer\">Parsley and Lemon Tabbouleh</a>, plus fluffy dinner rolls and baguette, and you’re set. A decked-out cheese tray is always a crowd-pleaser, and dessert is a must for a buffet table. Fill pretty, tiered dishes with all-time favourites such as&nbsp;<a href=\"/recipes/classic-butter-tarts/\" target=\"_self\" rel=\"noopener noreferrer\">Butter Tarts</a>,&nbsp;<a href=\"https://panache.ca/en/products/chocolate-covered-mini-profiteroles-300-g/\">Panache Profiteroles</a>&nbsp;and a range of butter cookies. And don’t forget the Gingerbread House. Make it up before-hand and it can also serve as centerpiece for your holiday spread.</p>\n<p>Pair with: A holiday buffet menu calls for versatile wines. Sauvignon Blanc, dry rosé and Rhone-style reds are winning matches for popular buffet menus.</p>\n",
                  "articleList": [],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2022/11/Five-Christmas-Dinner-Menus-for-all-Your-Get-Togethers.jpg",
                  "bannerText": "Five Christmas dinner menus for all your get-togethers",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "",
                  "category": [],
                  "createdAt": 1748324909,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Plan the perfect holiday meal with Christmas dinner menus from Sobeys. Appetizers, mains, and desserts all in one festive place.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Five Christmas dinner menus for all your get-togethers | Sobeys Inc.",
                  "objectID": "a8077f52-6bbf-45cc-bfb2-ab526630cf6f",
                  "orderNow": "",
                  "pageSlug": "christmas-dinner-menus",
                  "postedBy": "",
                  "postedDate": 1749790341,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Five Christmas dinner menus for all your get-togethers",
                  "updatedAt": 1749790341,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Foodie Christmas Gift Ideas"
                      },
                      "category": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Holiday"
                          }
                      ],
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "foodie-christmas-gift-ideas"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Foodie Christmas Gift Ideas"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "",
                  "articleList": [
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2015/05/waffles.jpg",
                          "postedDate": 1415836800,
                          "slug": "holiday-brunch-made-easy",
                          "title": "Holiday Brunch Made Easy",
                          "videoThumbnail": ""
                      }
                  ],
                  "articleType": "product-list",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Foodie-Gift-Guide.jpg",
                  "bannerText": "Foodie Christmas Gift Ideas",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "articles/foodie-christmas-gift-ideas",
                  "category": [
                      "Holiday"
                  ],
                  "createdAt": 1746725227,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "<p>We’ve got just what you need for all the food lovers on your list this year. Check out our foodie gift ideas for the chocolate lover, the entertainer, the snacker or the cheeseboard lover in your life, with a variety of products that will put you on the nice list for next year.</p>\n",
                  "metaDescription": "<p>Looking to learn Foodie Christmas Gift Ideas? This guide provides insights, simple steps, and resources to help you start and grow your knowledge.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Foodie Christmas Gift Ideas | Sobeys Inc.",
                  "objectID": "826b1179-4124-4a8d-82d6-69e6b9ee8cd7",
                  "orderNow": "",
                  "pageSlug": "foodie-christmas-gift-ideas",
                  "postedBy": "",
                  "postedDate": 1750068037,
                  "productList": [
                      {
                          "description": "<p>Chocolate fans will appreciate the thought you put into this delicious edible gift that includes a new take on hot chocolate, luxury biscuits from Belgium and simply divine chocolate-covered butter cookie bark!</p>",
                          "productHeaderConetnt": "<br>",
                          "productHeading": "",
                          "productImage": "",
                          "productTitle": "1. The Chocolate Lover",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>This decadent cookie bark is a true melt-in-your-mouth experience. Creamy chocolate combined with crunchy cookies and sweet, gooey marshmallow– it’s an irresistible treat that makes a perfect gift for any chocolate lover.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Panache-Milk-Chocolate.jpg",
                          "productTitle": "Panache Milk Chocolate Butter Cookie & Toasted Marshmallow Bark",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Indulgent, crunchy biscuits coated with chocolate and filled with smooth creamy centres. Every box contains four varieties, with variations of salted caramel, coconut filling, hazelnut filling, and rich cocoa filling.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Panache-Belgian-Biscuit.jpg",
                          "productTitle": "Panache Belgian Biscuit Ganache Assortment",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>This collection is the perfect gift for anyone with a sweet tooth. It’s a delightful variety of buttery biscuits coated in smooth and decadent chocolate, ideal for sharing around the table or enjoying as an indulgent snack with coffee or tea.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Panache-Belgian-Assortment.jpg",
                          "productTitle": "Panache Belgian Assortment",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Imagine a creamy white hot chocolate mix flecked with colourful candy cane pieces. It’s a pepperminty-cool and creamy sensation in every cup!</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Compliments-Candy-Cane.jpg",
                          "productTitle": "Compliments Candy Cane White Hot Chocolate Mix",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>These gifts are ideal for the social butterfly on your gift list who loves to gather friends and family and entertain with something tasty for sharing.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "",
                          "productTitle": "2. The Entertainer",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>In charge of desserts and don’t have the bandwidth to bake? Our seasonal Bake Shop Festive Cakes are just the lifesaver you need. Three luscious layers of vanilla cake flecked with confetti sprinkles are iced and ready to serve. Bonus: These are available in full, half and cake slices, should the host be entertaining a smaller crowd.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Festive-Cake.jpg",
                          "productTitle": "Festive Cake",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>A holiday gathering is not complete without a delicious sweet treat! Our Sliced Iced Cinnamon Swirl Cake is just what you need to top off a festive evening. Simply serve with a hot cup of tea, coffee or, better yet, a classic hot chocolate, and you’re good to go!</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Sliced-Iced.jpg",
                          "productTitle": "Sliced Iced Cinnamon Swirl Cake",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Take it easy this holiday and let us do the baking. We’ve got Compliments 8” mouth-watering, stuffed-full-of-apples-and-cinnamon apple pies, so all you need to do is get the vanilla ice cream out. If you’re feeling fancy, you can even&nbsp;<a href=\"/articles/five-fast-and-easy-ways-to-dress-up-a-store-bought-pie/\" aria-label=\"dress up your pies\">dress up your pies</a> with these easy and impressive ideas.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Compliments-Apple-Pie.jpg",
                          "productTitle": "Compliments Apple Pie",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Available for the holiday season only, our Compliments Mistletoe Wish Muffins are a holiday classic you’ll want on your sweet table. Combining the classic sweetness of chocolate chips with a refreshing hint of mint, they are sure to add a touch of festive cheer to any gathering.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Compliments-Mistletoe.jpg",
                          "productTitle": "Compliments Mistletoe Wish Muffins",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Whether it’s movie night, game night, or snacks after tobogganing with the kids, we’ve got a thoughtful and downright delicious mix of snacks the whole family can enjoy!</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "",
                          "productTitle": "3. The Snacker",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Deliciously rich and buttery, these mini chocolate shortbread cookies are made for any snacker who loves a classic with a twist. Whether paired with a cup of tea or enjoyed on their own, they bring just the right touch of indulgence to a festive evening.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Mini-Chocolate.jpg",
                          "productTitle": "Mini Chocolate Shortbread Cookies",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>These bite-sized cupcakes are perfect for a little holiday sweet treat. Topped with a swirl of creamy frosting and infused with refreshing peppermint flavours, they make an ideal snack for holiday parties or a cozy afternoon with a warm drink.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Compliments-Peppermint.jpg",
                          "productTitle": "Compliments Peppermint Mini Cupcakes",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Made with buttery pecans, smooth milk chocolate and gooey caramel, these pecan caramel clusters give the delicious balance of sweetness and crunch. Paired with a cup of coffee or tea and you have the ideal snack set up for a holiday movie night!</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Panache-Milk-Chocolate-Pecan.jpg",
                          "productTitle": "Panache Milk Chocolate Pecan Caramel Clusters",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Have that person in your life whose idea of a perfect plate includes all of the things on a charcuterie and&nbsp;cheese board? We’ve got foodie gift ideas to make gift shopping exceptionally easy.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "",
                          "productTitle": "4. The Cheeseboard Lover",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>For a friend who loves crafting the perfect charcuterie board, creamy Brie cheese is a must-have food gift for the holidays. With its soft and buttery texture, Brie is just the thing to include in a holiday cheese board with your favourite crackers, grapes, meats and more.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Ile-de-France.jpg",
                          "productTitle": "Ile de France Petit Brie",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Want to make a cheese board that truly stands out for the holidays? Whether sliced, cubed or enjoyed on its own, aged Havarti brings depth and character to any spread. The subtle sweetness and slight crystallisation from aging make it a go-to cheese for cured meats, crusty breads and fresh fruit.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Castello-Aged-Havarti.jpg",
                          "productTitle": "Castello Aged Havarti",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Sweet with a subtle kick of heat, this tangy red pepper jelly topper is sure to help elevate any holiday spread. Whether used as a garnish or a dipping sauce, it’s a must for holiday entertaining.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Panache-Tangy-Red.jpg",
                          "productTitle": "Panache Tangy Red Pepper Topper",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>These fig and thyme crisps are the perfect finishing touch to any charcuterie board. Combining the natural sweetness of fig with the aromatic flavours of thyme, these crunchy crisps pair beautifully with soft cheeses like brie or goat cheese.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/11/Panache-fig.jpg",
                          "productTitle": "Panache Fig & Thyme Crisps",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      }
                  ],
                  "recipeList": [],
                  "relatedArticles": "Related Articles",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Foodie Christmas Gift Ideas",
                  "updatedAt": 1750068037,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Everything You Need to Know About Lobster"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "lobster-101"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Everything You Need to Know About Lobster"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "",
                  "articleList": [],
                  "articleType": "product-list",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/articles/product-list/about_lobster_banner.jpg",
                  "bannerText": "Everything You Need to Know About Lobster",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "",
                  "category": [],
                  "createdAt": 1748861686,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Everything you need to know about Everything You Need to Know About Lobster, explained simply. Get expert insights, practical examples, and useful applications.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Everything You Need to Know About Lobster | Sobeys Inc.",
                  "objectID": "2dda5947-a7b3-4ce4-8784-15d093ce675a",
                  "orderNow": "",
                  "pageSlug": "lobster-101",
                  "postedBy": "",
                  "postedDate": 1749965222,
                  "productList": [
                      {
                          "description": "<p>Nothing beats the sweet, succulent taste of fresh Canadian lobster! Our first-of-the-season lobster is sourced fresh from the pristine waters of the Atlantic coast. It’s Ocean Wise recommended and backed by our <a href=\"/value-flyer/\">Fresh Guarantee</a>, so you can feel good about every delicious bite.</p><p>With its firm yet tender texture and naturally sweet, buttery flavour, lobster is many seafood lovers’ favourite. It pairs beautifully with melted butter, fresh herbs and a variety of seasonings, making it a versatile choice for any dish. Whether served whole, tossed into a creamy pasta or piled high in a classic lobster roll, fresh lobster is always a treat.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/season_lobster.jpg",
                          "productTitle": "First-of-the-season lobster",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Lobster is a versatile seafood that can be prepared in a variety of delicious ways. Boiling is a classic and simple method, as cooking the lobster quickly in salted water helps lock in its natural sweetness. Just serve it with melted butter and a squeeze of lemon, and you have a timeless treat. Steaming is another great option, as it preserves the delicate texture while making it easier to remove the meat from the shell.</p><p>For a smoky depth of flavor, grilling is an excellent choice. Simply split the lobster in half, brush it with butter or a garlic herb marinade, and grill until lightly charred.</p><p>If you're craving something casual yet iconic, lobster rolls are a must-try. Lobster also adds rich, indulgent flavour to creamy pastas, risottos, and seafood chowders, making it a standout ingredient in any dish.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/cook-lobster.jpg",
                          "productTitle": "What is the best way to cook lobster?",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Lobster’s rich, buttery flavour pairs beautifully with a variety of sides and seasonings. Some classic accompaniments include melted butter, fresh lemon wedges, and herb-infused sauces that enhance its natural sweetness. For a light and refreshing contrast, crisp green salads with citrus or grilled asparagus are excellent choices. If you’re looking for a heartier pairing, try buttery mashed potatoes, roasted vegetables, or corn-on-the-cob to complement lobster’s texture and taste.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/serve-with-lobster.jpg",
                          "productTitle": "What to serve with lobster",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      },
                      {
                          "description": "<p>Lobster’s sweet, delicate flavour pairs very well with crisp white wines that enhance its richness without overpowering it. Chardonnay is a classic choice, particularly oaked varieties that compliments lobster’s buttery notes. Sauvignon Blanc is another great option. Its crisp acidity and citrusy flavours help cut through the richness of lobster dishes to create a balanced and delicious dining experience.</p>",
                          "productHeaderConetnt": "",
                          "productHeading": "",
                          "productImage": "/content/dam/empire/sobeys/assets/articles/product-list/well-with-lobster.jpg",
                          "productTitle": "What wines go well with lobster?",
                          "viewProductCta": "",
                          "viewProductUrl": ""
                      }
                  ],
                  "recipeList": [],
                  "relatedArticles": "",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Everything You Need to Know About Lobster",
                  "updatedAt": 1749965222,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "The ultimate fall pantry planning guide"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "pantry-essentials"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "The ultimate fall pantry planning guide"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "<p>A well-stocked pantry is a cool-weather lifesaver. It means you always have what you need without having to make another trip to the store. Pull together a meal or a snack faster than a pit stop to the drive-through and save money while you’re at it. Here are some of our favourite must-haves for easy flavour boosts any night.</p>\n<h2>Oils &amp; Vinegars</h2>\n<p>These key flavour-building ingredients are must-haves.</p>\n<h3>Canola oil</h3>\n<p>Good for frying, stir-frying or sautéing. Its smoke point is fairly high, so it won’t burn.</p>\n<h3>Extra-virgin olive oil</h3>\n<p>An ideal finishing touch, drizzled over flatbreads or pasta, or for use in vinaigrettes.</p>\n<h3>Sesame seed and nut oils</h3>\n<p>These have distinct flavours that can boost the taste of salads, noodle dishes and soups.</p>\n<h3>Balsamic, red wine and white wine vinegars</h3>\n<p>These provide a tangy flavour when added to dressings, vinaigrettes, marinades and easy no-cook salsas.</p>\n<h3>How to store oils</h3>\n<p>Oil and vinegar should be kept in a cool, dark, dry place in your pantry. Don’t store beside the stove or in front of a kitchen window, as the heat and light can degrade them. Nut oils are more perishable and should be refrigerated after opening.</p>\n<h2>Herbs, Spices, and Salts</h2>\n<p>Give meals layers of flavour with these suggestions and find more ideas in our handy guide to using herbs.</p>\n<h3>Dried basil, dill, thyme, and oregano</h3>\n<p>These add an aromatic note to everything from proteins to whole grains to vegetables to pasta dishes.</p>\n<h3>Spices</h3>\n<p>Dried ginger, Chinese five spice, and curry blends are good additions to your pantry to add to Asian and Indian dishes. Cumin, paprika, and chilies bring Latin American and Caribbean dishes to life.</p>\n<h3>Black pepper</h3>\n<p>A must-have (use a pepper grinder so it’s always freshly ground), along with crushed red chili flakes. Use to add heat and punch up flavour in everything from soups and stews to sauces, dressings, and marinades to omelettes to grain dishes.</p>\n<h3>Baking spices</h3>\n<p>Cinnamon, vanilla, and nutmeg are staple spices for baking, but can also be used to give savoury meat dishes an unexpected kick. If you’re a keen baker, consider whole versions of these spices. Freshly grated cinnamon and nutmeg and whole vanilla beans tend to have a fresher flavour than when you purchase them pre-ground or in extract form.</p>\n<h3>Salts</h3>\n<p>In addition to table salt, sea salt or kosher salt will help bring out the best flavours in your cooking and baking.</p>\n<h3>How to store dried herbs, spices, and salts</h3>\n<p>Dried herbs and spices can last for months, though the flavour does fade over time. Whole spices require a little more effort (grinding before use) but keep their flavour longer than pre-ground versions. Store all herbs and spices away from direct heat and light for optimal freshness.</p>\n<h2>Pasta, Grains, and Legumes</h2>\n<h3>Pasta</h3>\n<p>Easy to make, inexpensive, and crowd-pleasing. Keep a stock of your family’s preferred varieties, such as spaghetti, rigatoni, and macaroni. If gluten is a concern, have gluten-free options on hand — they cook up and taste just like the real deal.</p>\n<h3>Couscous</h3>\n<p>A type of pasta, couscous is a Middle Eastern staple that’s easy to make. Dress it up by adding nuts, vegetables, or dried fruit for a flavourful side.</p>\n<h3>Asian rice noodles</h3>\n<p>These are essential for making a stir-fry or pad Thai. They cook quickly and provide a blank al dente canvas for sauces, herbs, and crisp vegetables.</p>\n<h3>Dried beans, chickpeas, and lentils</h3>\n<p>Inexpensive, nutrient-dense, and budget-friendly, these versatile ingredients are delicious in a variety of dishes. Dried beans and chickpeas need to be soaked for eight hours or overnight before use in recipes, while canned can be used right away. Try in dips, chili, soups, or stews.</p>\n<h3>Rice, Quinoa, and Barley</h3>\n<p>These budget-friendly grains can be quickly prepared and cooked in big batches, then frozen for easy reheating.</p>\n<h3>How to store legumes</h3>\n<p>If you buy dried legumes in bulk, store them in clear containers, such as large glass jars, rather than in plastic bags. Note on the container the date you bought them, and keep in a dry, cool place to extend shelf life.</p>\n<h2>Flours and Sweeteners</h2>\n<p>Even if you’re not a baker, having flour and sweeteners on hand can expand your meal options.</p>\n<h3>All-purpose flour&nbsp;</h3>\n<p>Key for whipping up baked goods, making roux for gumbo, and thickening sauces, gravies, or puddings. If you’re gluten-intolerant, cornstarch and rice flour work as solid substitutes.</p>\n<h3>White sugar, brown sugar, or raw cane sugar</h3>\n<p>Can be used in everything from salsas and sauces to condiments to pickling. They can also balance out vinaigrettes and marinades. In many applications, you can use maple syrup or honey instead.</p>\n<h3>How to store flour and sweeteners</h3>\n<p>Clean, dry containers with airtight lids are ideal for flours, sugars, and sweeteners, which should be stored in cool, dark cupboards. Pure maple syrup should be refrigerated after opening.</p>\n<h2>Sauces and Condiments</h2>\n<p>A good sauce or condiment can instantly turn a ho-hum dish into a crowd-pleaser. Mustard, ketchup, mayonnaise, soy sauce, tomato sauce, fish sauce, and hot sauce are must-have condiments for meals such as burgers, sandwiches, and sushi. Dijon mustard livens up vinaigrettes, fish sauce adds more savoury flavour to Asian-style stir-fries and noodle dishes, and hot sauces can be introduced into any dish where a little heat is desired. Mayonnaise swirled with a bit of mustard or hot sauce doubles as a dip as well.</p>\n<h3>Broth (vegetable, chicken, or beef)</h3>\n<p>An instant base for soups, stews, and chili. Used in place of water, it also adds flavour to rice and grain dishes.</p>\n<h3>How to store condiments and sauces</h3>\n<p>Most of the condiments mentioned can be kept in the pantry unopened for a year. Once opened, their shelf lives vary. Check the best-before dates on condiments and sauces regularly.</p>\n<h2>Nuts and Seeds</h2>\n<p>These tasty foods from plants give dishes textural interest and a nutty nuance. Almonds, walnuts, and peanuts make for easy snacks and add delicious crunch to Asian-style noodle dishes, rice pilafs, yogurt, and salads. Along with seeds, such as pumpkin, sesame or sunflower, they form the base for homemade trail mix and morning granola.</p>\n<h3>Nut butters</h3>\n<p>Almond and peanut butters are irresistible as sandwich spreads, blended into smoothies or mixed into sauces. Tahini, or sesame seed butter, adds essential depth of flavour to hummus.</p>\n<h3>How to store nuts and seeds</h3>\n<p>Keep nuts and seeds in clean, dry containers away from heat and light. Ground nuts and seeds have shorter shelf lives, so store them in the freezer, or buy whole and grind at home. A general shelf-life guideline: Store nuts and seeds for three months at room temperature; six months in the fridge; or a year in the freezer.</p>\n<h2>Canned fruit and Vegetables</h2>\n<h3>Tomatoes (whole, crushed, diced, or as a sauce or paste)</h3>\n<p>A classic ingredient in pasta sauce, soup and chili.</p>\n",
                  "articleList": [
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2016/09/tomato.jpg",
                          "postedDate": 1473379200,
                          "slug": "10-easy-ways-use-canned-diced-tomatoes",
                          "title": "10 Easy Ways to Use Canned Diced Tomatoes",
                          "videoThumbnail": ""
                      },
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2023/01/Braised_beans.jpg",
                          "postedDate": 1471996800,
                          "slug": "pulses-101-guide-beans-peas-lentils",
                          "title": "Pulses 101: Your Guide to Beans, Peas and Lentils",
                          "videoThumbnail": ""
                      }
                  ],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2015/08/pantry_essentials.jpg",
                  "bannerText": "The ultimate fall pantry planning guide",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "",
                  "category": [],
                  "createdAt": 1748324912,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Learn the essentials of The ultimate fall pantry planning guide in this simplified guide. Great for beginners and pros who want to refresh their knowledge.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "The ultimate fall pantry planning guide | Sobeys Inc.",
                  "objectID": "14aaed90-ac6a-4e6a-ba19-4604632b3cd1",
                  "orderNow": "",
                  "pageSlug": "pantry-essentials",
                  "postedBy": "",
                  "postedDate": 1749969781,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "Related Articles",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "The ultimate fall pantry planning guide",
                  "updatedAt": 1749969781,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Summer product must-tries you don’t want to miss"
                      },
                      "category": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Summer"
                          }
                      ],
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "summer-must-tries-sobeys"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Summer product must-tries you don’t want to miss"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "<p>Here’s your fresh summer shopping hit list that’s worthy of backyard BBQs, patios, cottages, and pool parties. We’ve got icy treats, snacks, drinks, and more to make the most of every summer moment, from returning fan favourites to limited-time-only releases to brand-new food products.</p>\n<h3>1. Summer Cookie Collection&nbsp;</h3>\n<p>Revel in sweet nostalgia with these sweet fruit-filled Bakery Dept. cookies. They’re just what your summer needs.</p>\n",
                  "articleList": [],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/summer-products-1.jpg",
                  "bannerText": "Summer product must-tries you don’t want to miss",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "articles/summer-must-tries-sobeys",
                  "category": [
                      "Summer"
                  ],
                  "createdAt": 1746725215,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [
                      {
                          "bottomDescription": null,
                          "description": "<p>These baked fresh in-store thumbprint-style sugar cookies topped with a tangy lemon filling and a drizzle of white chocolate make for a perfect fresh summer bite!</p>",
                          "herotitle": "Lemon Sugar Cookies",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/lemon-sugar-cookies.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>If blueberry thumbprint-style cookies are more your flavour, you’ll be happy to know we’ve got those, too, freshly baked and with an exclusive-to-use recipe that’s sure to put a smile on your face.</p>",
                          "herotitle": "Blueberry Sugar Cookies",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/blueberry-sugar-cookies.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Bring on summer fun with three layers of white confetti cake, decorated in-store and embellished with confetti sprinkles. Pick your custom-trim icing colour and your candle, then make a wish! Available in whole round, half cake or cake slice options from our Bakery Dept.</p>",
                          "herotitle": "2. Funfetti Cake",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/funfetti-cake.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>The classic trifecta of chocolate, vanilla, and strawberry comes to life in this irresistible triple-layer cake. Take your pick of chocolate, vanilla or strawberry icing, top with a maraschino cherry by our in-store cake decorators, and choose a whole round cake, half cake or cake slice to celebrate any summer occasion or just because.</p>",
                          "herotitle": "3. Neapolitan Cake",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/neapolitan-cake.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Take your pick of a strawberry or blueberry muffin featuring a tender crust and a moist crumb. A crunchy coarse-sugar streusel topping coats the strawberry muffin and features no artificial colours or flavours. The chocolate chip muffin is dotted with chocolatey chips, and all of them are as tasty as they look! Perfectly portable for a cottage getaway, a picnic, or a midweek snack for your family.</p>",
                          "herotitle": "4. Compliments Muffins",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/muffins.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Swirls of cotton candy-, raspberry- and strawberry-flavoured ice creams come together for this almost-magical summertime combination. No artificial flavours means you get more fun in every colourful scoop to brighten any day.</p>",
                          "herotitle": "5. Compliments Unicorn Twirl Ice Cream",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/compliments-unicorn.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Sure to put a smile on any ice cream lover’s face, this scrumptious scoop features a blue marshmallow ripple and sprinkles without any artificial flavour. All you need is an occasion, a birthday candle, and a hot, sunny day.</p>",
                          "herotitle": "6. Compliments Birthday Cake Flavour Light Ice Cream",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/birthday-ice-cream.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Made using the finest potatoes, vegetable oil, and seasonings, these chips are kettle-cooked for flavour and crunch. Thickly sliced and slow-cooked to a golden finish, these value-size packs contain sea salt–dusted chips for a truly snackable bite!</p>",
                          "herotitle": "7. Compliments Extra Crunchy Kettle-Cooked Potato Chips",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/extra-crunchy-chips.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Kettle-cooked the traditional way, this perfectly popped corn is sweetened with sugar and seasoned with salt. Take a value-size bag to the cottage, the campsite, or your backyard for the ultimate outdoor movie night!</p>",
                          "herotitle": "8. Compliments Sweet & Salty Kettle Corn",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/sweet-corn.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Pick up a bag of these zesty salt and vinegar–flavoured value-size chips to take with you on a picnic, to the beach, or to the dock. Or crush over a hot dog for a crunchy topper!</p>",
                          "herotitle": "9. Compliments Salt & Vinegar Flavour Potato Chips",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/vinegar-chips.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Bite into a tender, juicy five-ounce burger made with 100% prime rib cuts of beef. We do the heavy lifting so all you have to do is grill, dress, and dig in!</p>",
                          "herotitle": "10. Compliments Prime Rib Beef Burgers",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/compiments-beef-burger.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Give your next salad bowl that je ne sais quoi with this tangy, sophisticated red wine and shallot vinaigrette. Small batch made with no artificial flavours or colours, the dressing’s pretty pink hue comes from the wine vinegar with real flecks of shallots that set off any summer salads.</p>",
                          "herotitle": "11. Panache Shallot and Red Wine Salad Dressing",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/panache-salad-dressing.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Cool and crisp Compliments Sparkling Water comes in a variety of flavours, but this classic orange is a must-try! Compliments Sparkling Water is made with natural flavours, without sweeteners or sugars, and is a refreshing summer sipper. It’s the perfect cooler stock-up—find your favourite flavour!</p>",
                          "herotitle": "12. Compliments Sparkling Water",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/orange-sparkling-water.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Just like the pitmasters from the American South we rub our Panache Texas-style Mesquite Beef Brisket with a special spice mix, then slowly smoke it over 9 hours using actual mesquite wood chips until it becomes tender, with a deep smoke aroma and a dark outer bark. Get it sliced at our Deli Dept. and use it in our&nbsp;<a href=\"https://www.sobeys.com/en/recipes/bbq-brisket-slider/\">BBQ Brisket Sliders</a> for something uniquely delicious this summer!</p>",
                          "herotitle": "13. Panache Brisket",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/brisket.jpg",
                          "imagePosition": "left"
                      }
                  ],
                  "heroTilesArticle": [
                      {
                          "description": "<p>These baked fresh in-store thumbprint-style sugar cookies topped with a tangy lemon filling and a drizzle of white chocolate make for a perfect fresh summer bite!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Lemon Sugar Cookies",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/lemon-sugar-cookies.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>If blueberry thumbprint-style cookies are more your flavour, you’ll be happy to know we’ve got those, too, freshly baked and with an exclusive-to-use recipe that’s sure to put a smile on your face.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Blueberry Sugar Cookies",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/blueberry-sugar-cookies.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Bring on summer fun with three layers of white confetti cake, decorated in-store and embellished with confetti sprinkles. Pick your custom-trim icing colour and your candle, then make a wish! Available in whole round, half cake or cake slice options from our Bakery Dept.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "2. Funfetti Cake",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/funfetti-cake.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>The classic trifecta of chocolate, vanilla, and strawberry comes to life in this irresistible triple-layer cake. Take your pick of chocolate, vanilla or strawberry icing, top with a maraschino cherry by our in-store cake decorators, and choose a whole round cake, half cake or cake slice to celebrate any summer occasion or just because.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "3. Neapolitan Cake",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/neapolitan-cake.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Take your pick of a strawberry or blueberry muffin featuring a tender crust and a moist crumb. A crunchy coarse-sugar streusel topping coats the strawberry muffin and features no artificial colours or flavours. The chocolate chip muffin is dotted with chocolatey chips, and all of them are as tasty as they look! Perfectly portable for a cottage getaway, a picnic, or a midweek snack for your family.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "4. Compliments Muffins",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/muffins.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Swirls of cotton candy-, raspberry- and strawberry-flavoured ice creams come together for this almost-magical summertime combination. No artificial flavours means you get more fun in every colourful scoop to brighten any day.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "5. Compliments Unicorn Twirl Ice Cream",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/compliments-unicorn.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Sure to put a smile on any ice cream lover’s face, this scrumptious scoop features a blue marshmallow ripple and sprinkles without any artificial flavour. All you need is an occasion, a birthday candle, and a hot, sunny day.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "6. Compliments Birthday Cake Flavour Light Ice Cream",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/birthday-ice-cream.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Made using the finest potatoes, vegetable oil, and seasonings, these chips are kettle-cooked for flavour and crunch. Thickly sliced and slow-cooked to a golden finish, these value-size packs contain sea salt–dusted chips for a truly snackable bite!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "7. Compliments Extra Crunchy Kettle-Cooked Potato Chips",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/extra-crunchy-chips.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Kettle-cooked the traditional way, this perfectly popped corn is sweetened with sugar and seasoned with salt. Take a value-size bag to the cottage, the campsite, or your backyard for the ultimate outdoor movie night!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "8. Compliments Sweet & Salty Kettle Corn",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/sweet-corn.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Pick up a bag of these zesty salt and vinegar–flavoured value-size chips to take with you on a picnic, to the beach, or to the dock. Or crush over a hot dog for a crunchy topper!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "9. Compliments Salt & Vinegar Flavour Potato Chips",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/vinegar-chips.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Bite into a tender, juicy five-ounce burger made with 100% prime rib cuts of beef. We do the heavy lifting so all you have to do is grill, dress, and dig in!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "10. Compliments Prime Rib Beef Burgers",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/compiments-beef-burger.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Give your next salad bowl that je ne sais quoi with this tangy, sophisticated red wine and shallot vinaigrette. Small batch made with no artificial flavours or colours, the dressing’s pretty pink hue comes from the wine vinegar with real flecks of shallots that set off any summer salads.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "11. Panache Shallot and Red Wine Salad Dressing",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/panache-salad-dressing.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Cool and crisp Compliments Sparkling Water comes in a variety of flavours, but this classic orange is a must-try! Compliments Sparkling Water is made with natural flavours, without sweeteners or sugars, and is a refreshing summer sipper. It’s the perfect cooler stock-up—find your favourite flavour!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "12. Compliments Sparkling Water",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/orange-sparkling-water.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Just like the pitmasters from the American South we rub our Panache Texas-style Mesquite Beef Brisket with a special spice mix, then slowly smoke it over 9 hours using actual mesquite wood chips until it becomes tender, with a deep smoke aroma and a dark outer bark. Get it sliced at our Deli Dept. and use it in our&nbsp;<a href=\"https://www.sobeys.com/en/recipes/bbq-brisket-slider/\">BBQ Brisket Sliders</a> for something uniquely delicious this summer!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "13. Panache Brisket",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/brisket.jpg",
                          "imagePosition": "left"
                      }
                  ],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Discover what makes Summer product must-tries you don’t want to miss important and how to apply it. This guide offers practical advice and real-life use cases.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Summer product must-tries you don’t want to miss | Sobeys Inc.",
                  "objectID": "090a0134-b160-4750-bf96-dfe8902af1e1",
                  "orderNow": "",
                  "pageSlug": "summer-must-tries-sobeys",
                  "postedBy": "",
                  "postedDate": 1750048126,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Summer product must-tries you don’t want to miss",
                  "updatedAt": 1750048126,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Go global with grilled skewers and kabobs"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "go-global-with-grilled-skewers-and-kabobs"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Go global with grilled skewers and kabobs"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "<p>Around the world in 80 skewers? Yes, you can! We’ve got flavour-pairing ideas and recipes from North America to South America and beyond, covering your favourite kabobs, plus useful tips to ensure that every skewer is tender and juicy. Let’s get grilling!</p>\n",
                  "articleList": [],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/01/Kabobs-from-around-the-world.jpg",
                  "bannerText": "Go global with grilled skewers and kabobs",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "",
                  "category": [],
                  "createdAt": 1748324909,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [
                      {
                          "bottomDescription": null,
                          "description": "<p>Let’s start with the mammoth continent of North America. We’ve got a skewer featuring your favourite flavours covered, from Cajun spices to Canadian maple syrup to Mexican chilies!</p>",
                          "herotitle": "North America",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/North-American-skewers.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Heading down to South America—the home of the potato, open-fire barbecuing and cumin-spiced meats served with herb-flecked chimichurri salsas—we bring you skewers that reflect this continent’s grilling culture.</p>",
                          "herotitle": "South America",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/South-America.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Grab your plates and fill them with the robust fresh flavours of the Mediterranean, with such countries as Greece, Italy, Spain, and France all represented. Bon voyage!</p>",
                          "herotitle": "Europe",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/European__inspired_kabobs.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Revel in the umami-bursting flavours of the Pan Pacific region, with recipes ranging from Korean-style BBQ skewers, Thai-inspired curries, and Japanese-style izakaya favourites, all from the comfort of your own grill!</p>",
                          "herotitle": "Pan Pacific",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/Pan-Asican-style-skewers.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Turn your backyard, balcony, cottage, or lakeside tent into a Caribbean oasis with these island-friendly flavours. From jerk-style chicken to pork and pineapple skewers, all you have to do is bring the grill!</p>",
                          "herotitle": "Caribbean",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/Caribbean-inspired-kabobs.jpeg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>From the souks of Northern Africa to the earthy spices of the south, Africa has a whole continent of fabulous skewer flavour pairings ready for your grill.</p>",
                          "herotitle": "Africa",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/African-inspired-kabobs.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Head straight to your spice cabinet and get ready to bring the flavours of India to your backyard BBQ! From takeout staples like butter chicken and tikka masala to heady vindaloo and smoky Chettinad, this list is your ticket to the spice capital of the world!</p><p><strong>Tip:&nbsp;</strong>Best enjoyed served with naan bread or flaky paratha (cut into bite-size portions) and a side of mint or coriander chutney. Use mild, medium, or spicy sauce/seasoning options to taste.</p>",
                          "herotitle": "India",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/01/Kabobs-from-around-the-world.jpg5",
                          "imagePosition": "left"
                      }
                  ],
                  "heroTilesArticle": [
                      {
                          "description": "<p>Let’s start with the mammoth continent of North America. We’ve got a skewer featuring your favourite flavours covered, from Cajun spices to Canadian maple syrup to Mexican chilies!</p>",
                          "heroBottomContent": "<h3>Montreal-Style BBQ Marinade or Three-Pepper Marinade</h3><p>Sterling Silver® Top Sirloin Beef + Montreal-style BBQ marinade or three-pepper marinade + vegetables Ready-when-you-are kabobs can be customized for you at our Meat Dept. with any one of our marinade or vegetable options.</p><h3>Maple Chipotle Marinated</h3><p>Ocean Wise Atlantic salmon or pork tenderloin + vegetables + maple chipotle marinade Ready-made kabobs from our Seafood Dept. can be customized with any one of our marinade or vegetable options.</p><h3>Honey Garlic Marinated</h3><p>Shrimp + vegetables + honey garlic marinade Ready-made kabobs from our Seafood Dept. can be customized with any one of our marinade or vegetable options.</p><h3>Cajun Spice Marinated</h3><p>Shrimp or chicken + vegetables + Cajun spice marinade Ready-made kabobs from our Meat and Seafood departments can be customized with any one of our marinade or vegetable options.</p><h3>Maple Glazed Scallops</h3><p>Scallops + maple syrup + butter + pepper.&nbsp;<a class=\"underline_text\" href=\"/recipes/maple-glazed-scallops/\">Get the recipe</a>.</p><h3>Spicy BBQ Beef Kabobs</h3><p>Beef + vegetables + spicy BBQ sauce + chipotle pepper. <a class=\"underline_text\" href=\"/recipes/spicy-bbq-beef-kabobs-southwest-potato-skins/\">Get the recipe.</a></p><h3>Barbecue Pizza Skewers</h3><p>Pepperoni slices + pizza dough + cheese + tomato sauce. <a href=\"/recipes/barbecue-pizza-skewers/\">Get the recipe.</a></p><h3>Smoky Sausage Kabobs</h3><p>Smoked sausages + dill pickles + onions + honey mustard. <a href=\"/recipes/smoky-sausage-kabobs/\">Get the recipe</a></p><h3>Chipotle Shrimp Mango &amp; Sweet Onion Kabobs</h3><p>Jumbo black tiger shrimp + mango + sweet onion + chipotle BBQ sauce + cilantro.&nbsp;<a href=\"/recipes/chipotle-shrimp-mango-sweet-onion-kabobs\">Get the recipe</a></p><h3>Tequila Lime Habanero Chicken Kabobs</h3><p>Chicken + avocado + tequila lime habanero BBQ sauce + red onion + lime juice. <a href=\"/recipes/tequila-lime-habanero-chicken-kabobs/\">Get the recipe</a></p><h3>Grilled Fruit Skewers with Habanero Caramel Sauce</h3><p>Mango + papaya + pineapple + tequila lime habanero BBQ sauce + butter + whipping cream.&nbsp;<a href=\"/recipes/grilled-fruit-skewers-habanero-caramel-sauce\">Get the recipe</a></p><h3>Banana Split Kabobs</h3><p>Banana + large marshmallows + chocolate chips + peanut butter cookies + maraschino cherries.&nbsp;<a href=\"/recipes/banana-split-kabobs/\">Get the recipe</a></p><h3>Strawberry Shortcake Kabobs</h3><p>Strawberries + angel food cake + cinnamon + honey + Greek yogurt. <a href=\"/recipes/strawberry-shortcake-kabobs/\">Get the recipe</a></p><h3>Barbecue Pie Pops</h3><p>Frozen mini tart shells + fruit jam + chocolate chips + egg. <a href=\"/recipes/barbecue-pie-pops/\">Get the recipe</a></p><h3>Peanut Brittle Apple Pops</h3><p>Honeycrisp or Fuji apples + peanuts + sugar + butter + corn syrup + apple cider vinegar.&nbsp;<a href=\"/recipes/peanut-brittle-apple-pops/\">Get the recipe</a></p><h3>Cheesecake Truffle Skewers</h3><p>Cream cheese + icing sugar + vanilla + vanilla pudding powder + butter + assorted toppings.&nbsp;<a href=\"/recipes/cheesecake-truffle-skewers/\">Get the recipe</a></p><h3>Glazed Fruit Skewers with Strawberry-Yogourt Dip</h3><p>Watermelon + apples + grapes + pineapple + lemon juice + honey + ground cinnamon or cardamom.&nbsp;<a href=\"/recipes/glazed-fruit-skewers-with-strawberry-yogourt-dip/\">Get the recipe</a></p><h3>S’mores Skewers</h3><p>Marshmallows + brownie pieces + graham cracker crumbs. <a href=\"/recipes/smores-skewers/\">Get the recipe</a></p>",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "North America",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/North-American-skewers.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Heading down to South America—the home of the potato, open-fire barbecuing and cumin-spiced meats served with herb-flecked chimichurri salsas—we bring you skewers that reflect this continent’s grilling culture.</p>",
                          "heroBottomContent": "<h3>Peruvian-Beef &amp; Potato Kabobs with Mint Chimichurri</h3><p>Beef top sirloin + mini yellow-fleshed potatoes + garlic + ground cumin + mint + cilantro + cilantro chili lemon grillings.</p><p>Or try our ready-made Sterling Silver® Top Sirloin beef kabobs with our chimichurri marinade from our Meat Dept. that can be customized with any one of vegetable options.&nbsp;<a href=\"/recipes/peruvian-beef-potato-kebobs-with-mint-chimichurri/\">Get the recipe</a>.</p><h3>Chimichurri Beef Skewers</h3><p>Beef top sirloin + onion + garlic + red wine vinegar + parsley + cayenne pepper + lime juice.&nbsp;<a href=\"https://www.sobeys.com/en/recipes/chimichurri-beef-skewers/\">Get the recipe</a></p><h3>Cumin-Spiced Pork Skewers</h3><p>Boneless pork loin centre chops + ground cumin + ginger seasoning paste + roasted garlic seasoning paste + olive oil.&nbsp;<a href=\"https://www.sobeys.com/en/recipes/cumin-spiced-pork-skewers-with-apricot-mustard-dipping-sauce/\">Get the recipe</a></p><h3>Grilled Mini Potato &amp; Garlic Skewers</h3><p>Mini red or white potatoes + garlic + fresh rosemary + lemon juice + olive oil.&nbsp;<a href=\"https://www.sobeys.com/en/recipes/grilled-mini-potato-garlic-skewers/\">Get the recipe</a></p><h3>Beer &amp; Cumin Marinated Beef Kabobs</h3><p>Cubed beef tenderloin or sirloin + crushed garlic + beer (IPA) + scallions + ground cumin + olive oil</p><h3>Carne Asada Ecuadorian-Style Kabobs</h3><p>Thin-cut beef skirt steak + orange juice + crushed garlic + achiote powder + ground cumin + salt + vegetable oil</p>",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "South America",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/South-America.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Grab your plates and fill them with the robust fresh flavours of the Mediterranean, with such countries as Greece, Italy, Spain, and France all represented. Bon voyage!</p>",
                          "heroBottomContent": "<h3>Greek-Style Meatball Kabobs</h3><p>Angus beef meatballs + zucchini + red pepper + red onion + Greek dressing + feta cheese.&nbsp;<a href=\"/recipes/greek-meatball-kabobs/\">Get the recipe</a></p><h3>Veal Scallopini &amp; Mushroom Skewers</h3><p>Veal scallopini + cremini mushrooms + green onions + lemon juice + garlic. <a href=\"h/recipes/veal-scallopini-mushroom-skewers/\">Get the recipe</a></p><h3>Sausage Skewers with Remoulade Sauce</h3><p>Italian sausages + canned marinated artichoke hearts + cherry tomatoes. <a href=\"/recipes/sausage-skewers-with-remoulade-sauce/\">Get the recipe</a></p><h3>Greek-Style Pork Skewers</h3><p>Cubed pork tenderloin + mushrooms + zucchini + red wine vinegar + olive oil + oregano + garlic.&nbsp;<a href=\"/recipes/greek-style-pork-skewers-goat-cheese-sauce/\">Get the recipe</a></p><h3>Mediterranean-Style Lamb Chops &amp; Veggie Skewers</h3><p>Lamb shoulder cubed chops + zucchini + cherry tomatoes + herbes de Provence + red onion.&nbsp;<a href=\"/recipes/mediterranean-style-lamb-chops-veggie-skewers/\">Get the recipe</a></p><h3>Gruyère, Serrano &amp; Olive Skewers</h3><p>Gruyère cheese + Serrano ham + green olives + sherry vinegar + thyme + honey. <a href=\"/recipes/gruyere-serrano-olive-skewers/\">Get the recipe</a></p><h3>Piri Piri Shrimp Skewers</h3><p>Black tiger shrimp + zucchini + red pepper + red onion + Compliments Piri Piri Marinade</p><p>Or try our ready-made chicken kabobs with our piri piri marinade from our Meat Dept. that can be customized with any one of our vegetable options.&nbsp;<a href=\"/recipes/piri-piri-shrimp-skewers/\">Get the recipe</a>.</p><h3>Prosciutto, Olive &amp; Orange Skewers</h3><p>Prosciutto + navel oranges + Greek olives + balsamic vinegar. <a href=\"/recipes/prosciutto-olive-orange-skewers\">Get the recipe</a></p><h3>Italian-Style Marinade</h3><p>Chicken, firm white fish or shrimp + lemon juice + lemon zest + fresh rosemary + diced garlic</p><h3>Southern Mediterranean-Style Marinade</h3><p>Chicken, firm white fish or shrimp + smoked paprika + fresh thyme + hot sauce + sherry vinegar</p><h3>Grilled Caprese Skewers</h3><p>Cherry tomatoes + cubed halloumi cheese + basil leaves + cubed sourdough bread + olive oil + garlic + red wine vinegar</p>",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Europe",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/European__inspired_kabobs.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Revel in the umami-bursting flavours of the Pan Pacific region, with recipes ranging from Korean-style BBQ skewers, Thai-inspired curries, and Japanese-style izakaya favourites, all from the comfort of your own grill!</p>",
                          "heroBottomContent": "<h3>Korean-Style BBQ Marinade</h3><p>Chicken breast cubes + smoked pork belly + vegetables + Korean-style BBQ marinade Ready-when-you-are kabobs can be customized for you at our Meat Dept. with any one of our marinade or vegetable options.</p><h3>Campfire Sesame-Soy Kabobs</h3><p>Cubed New York strip loin steaks + soy sauce + grated ginger + garlic + sesame oil + chili flakes.&nbsp;<a href=\"/recipes/campfire-sesame-soy-kabobs/\">Get the recipe</a></p><h3>Mandarin Ginger Shrimp Kabobs</h3><p>Extra large black tiger shrimp + roasted garlic seasoning paste + mango + pineapple + curry powder.&nbsp;<a href=\"h/recipes/mandarin-ginger-shrimp-kebobs/\">Get the recipe</a></p><h3>Curried Shrimp with Avocado &amp; Mango Skewers</h3><p>Extra large black tiger shrimp + roasted garlic seasoning paste + mango + pineapple + curry powder.&nbsp;<a href=\"/recipes/curried-shrimp-with-avocado-mango-skewers/\">Get the recipe</a></p><h3>Korean-Style Beef Skewers</h3><p>Top sirloin beef steak + soy sauce + mirin + sesame oil + grated ginger + garlic + hot chili flakes + green onion.&nbsp;<a href=\"h/recipes/korean-style-beef-skewers\">Get the recipe</a></p><h3>Grilled Chicken Skewers with Peanut Sauce</h3><p>Chicken tenders + lime juice + brown sugar + grated ginger + garlic. <a href=\"/recipes/grilled-chicken-skewers-with-peanut-sauce/\">Get the recipe</a></p><h3>Japanese-Style Teriyaki</h3><p>Beef or chicken cubes + soy sauce + brown sugar + garlic + grated ginger + sake</p><h3>Asian-Style Grilled Salmon Salad</h3><p>Cubed salmon + rice vinegar + soy sauce + brown sugar + grated ginger + garlic.&nbsp;<a href=\"http://localhost:4502/recipes/asian-grilled-salmon-salad\" style=\"background-color: rgb(255, 255, 255); font-family: adobe-clean, &quot;Source Sans Pro&quot;, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, Ubuntu, &quot;Trebuchet MS&quot;, &quot;Lucida Grande&quot;, sans-serif;\">Get the recipe</a></p><h3>Pork Bites with Shaved Asparagus Salad</h3><p>Cubed pork tenderloin + soy sauce + hot sauce + brown sugar. <a href=\"/recipes/pork-bites-with-shaved-asparagus-salad/\">Get the recipe</a></p><h3>Filipino-Style Pork Skewer Marinade</h3><p>Cubed pork butt + 7Up + soy sauce + white vinegar + brown sugar + oyster sauce + crushed garlic + Thai chilies + sesame oil + banana ketchup</p><h3>Garlic Sesame Marinade</h3><p>Cubed chicken or beef tenderloin + sesame oil + soy sauce + crushed garlic + grated ginger + sugar + chili flakes + sesame seeds</p>",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Pan Pacific",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/Pan-Asican-style-skewers.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Turn your backyard, balcony, cottage, or lakeside tent into a Caribbean oasis with these island-friendly flavours. From jerk-style chicken to pork and pineapple skewers, all you have to do is bring the grill!</p>",
                          "heroBottomContent": "<h3>Chicken and Zucchini Kabobs with Tropical Couscous</h3><p>Cubed boneless chicken thighs + zucchini + pineapple passion fruit juice + apple cider vinegar + canola oil.&nbsp;<a href=\"/recipes/chicken-zucchini-kabobs-with-tropical-couscous-aka-goblinkabobs/\">Get the recipe</a></p><h3>Pork &amp; Pineapple Skewers</h3><p>Cubed pork loin + fresh pineapple + soy sauce + ginger seasoning paste + red onion + bacon.&nbsp;<a href=\"/recipes/pork-pineapple-skewers/\">Get the recipe</a></p><h3>Jamaican-Style BBQ Chicken</h3><p>Cubed chicken thigh + veggies + Compliments Ginger Ale Soda + lime juice + soy sauce + garlic + allspice + Spirited Mickie Dark &amp; Stormy BBQ Sauce.&nbsp;<a href=\"/recipes/jamaican-style-bbq-chicken/\">Get the recipe</a></p><h3>Easy Jerk Salmon Steaks with Mango Salsa</h3><p>Cubed salmon + garlic + jalapeño + allspice + brown sugar + cinnamon + soy sauce + lime zest.&nbsp;<a href=\"/recipes/easy-jerk-salmon-steaks-with-mango-salsa/\">Get the recipe</a></p><h3>Orange Glazed Salmon</h3><p>Cubed boneless salmon + orange juice + hot sauce + light brown sugar + garlic + green onions.&nbsp;<a href=\"h/recipes/orange-glazed-salmon/\">Get the recipe.</a></p><h3>Tropical-Style Marinade</h3><p>Protein of your choice cubed + veggies + orange juice + allspice + garlic + jalapeño</p><h3>Spicy Grilled Shrimp</h3><p>Black tiger shrimp + cayenne pepper sauce + roasted red peppers + lemon juice + garlic + parsley.&nbsp;<a href=\"/recipes/spicy-grilled-shrimp/\">Get the recipe</a></p><h3>Island-Style Fish Skewer Marinade</h3><p>Firm white fish cubes (halibut, snapper, seabass) + cilantro + lime juice + olive oil + garlic + paprika + ground cumin + Scotch Bonnet pepper + red onion</p><h3>Easy Glazed Jerk Lamb Kabobs</h3><p>Cubed lamb + jerk seasoning paste + honey + fresh thyme + lime juice + green chilies</p><h3>Rum-Glazed Pork Kabobs</h3><p>Cubed pork tenderloin + red bell pepper + onion + lime juice + allspice + cayenne pepper + vegetable oil. Rum glaze: Rum + butter + lime juice + brown sugar</p><h3>Grilled Pineapple Skewers &amp; Rum Caramel Sauce</h3><p>Pineapple + light brown sugar + butter + cream + rum. <a href=\"/recipes/grilled-pineapple-skewers-rum-caramel-sauce/\">Get the recipe.</a></p>",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Caribbean",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/Caribbean-inspired-kabobs.jpeg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>From the souks of Northern Africa to the earthy spices of the south, Africa has a whole continent of fabulous skewer flavour pairings ready for your grill.</p>",
                          "heroBottomContent": "<h3>Grilled Lamb Koftas with Lemon &amp; Mint</h3><p>Ground lamb + onion + fresh mint + lemon + garlic. <a href=\"/recipes/grilled-koftas-with-lemon-mint/\">Get the recipe</a></p><h3>Moroccan-Spiced Turkey Skewers with Couscous Salad</h3><p>Ground turkey + garlic + parsley + ground cumin + coriander + cinnamon. <a href=\"/recipes/moroccan-spiced-turkey-skewers-with-couscous-salad/\">Get the recipe.</a></p><h3>Harissa Roasted Chicken</h3><p>Cubed chicken thigh or breast + harissa paste + olive oil + salt + fresh mint. <a href=\"/recipes/harissa-roasted-chicken-orange-glazed-carrots/\">Get the recipe</a></p><h3>North African-Style Lamb Skewers</h3><p>Cubed lamb shoulder (with some fat remaining) + chopped red onion + lemon juice and zest + fresh cilantro + fresh mint + ground cumin + paprika + black pepper</p><h3>Algerian-Style Chicken Kabobs</h3><p>Cubed chicken breast + pineapple juice + dried thyme + chili powder + ground cumin + coriander + cayenne pepper + cinnamon stick + ginger powder + chopped onion + salt</p><h3>Sweet-Spicy North African-Style Marinade</h3><p>Cubed chicken or pork + raisins + cayenne pepper + pomegranate molasses + olive oil + red pepper + Peppadew peppers and juice + pepper (blitz in blender for marinade, save half for dipping)</p><h3>Moroccan-Style Vegetable Kabobs</h3><p>Sliced zucchini rings + bell peppers + red onion + mushrooms + olive oil + lemon juice + sweet paprika + ground cumin + cilantro + parsley + pepper + garlic powder</p><h3>Ethiopian-Style Berbere-Spiced Beet &amp; Feta Kabobs</h3><p>Roasted beets + ghee + fenugreek or black cardamom + cayenne pepper + paprika + ground ginger + coriander + feta</p><h3>Nigerian-Style Suya-Spiced Beef Kabobs</h3><p>Strips or cubed beef strip loin + ground roasted peanuts + smoked paprika + cayenne pepper + ground ging</p><h3>Somali-Style Xawaash-Seasoned Kabobs</h3><p>Cubed goat or lamb + fresh ginger + cilantro + ground cumin + coriander + turmeric + black peppercorns</p><h3>Congolese-Style Green-Seasoned Chicken Kabobs</h3><p>Cubed boneless chicken thigh + onion + lemon or lime juice + cilantro + thyme + green pepper + garlic + ginger</p><h3>South African-Style Braai-Spiced White Fish Kabobs</h3><p>Cubed white fish + red onion + tomatoes + garlic powder + onion powder + allspice + nutmeg + dried basil + cayenne pepper</p>",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Africa",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/05/African-inspired-kabobs.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Head straight to your spice cabinet and get ready to bring the flavours of India to your backyard BBQ! From takeout staples like butter chicken and tikka masala to heady vindaloo and smoky Chettinad, this list is your ticket to the spice capital of the world!</p><p><strong>Tip:&nbsp;</strong>Best enjoyed served with naan bread or flaky paratha (cut into bite-size portions) and a side of mint or coriander chutney. Use mild, medium, or spicy sauce/seasoning options to taste.</p>",
                          "heroBottomContent": "<h3>Tandoori Chicken</h3><p>Cubed chicken thighs + tandoori spice paste + beet juice + yogurt + lime juice + Thai red chilies + garlic + grated ginger.&nbsp;<a href=\"https://www.sobeys.com/en/recipes/tandoori-chicken\">Get the recipe</a></p><h3>Curry-Ginger Halibut</h3><p>Cubed halibut + curry powder + ginger seasoning paste + cilantro. <a href=\"https://www.sobeys.com/en/recipes/curry-ginger-halibut/\">Get the recipe</a><span style=\"color: rgb(64, 64, 64); font-family: &quot;GT Eesti Pro Light&quot;, GT-Eesti-Pro-Display-Light, sans-serif, sans-serif; font-size: 16px;\">.</span></p><h3>Curry Grilled Salmon with Creamy Cucumber Sauce</h3><p>Cubed salmon + salt + pepper + curry powder or chaat masala (½ tsp) + vegetable oil.&nbsp;<a href=\"https://www.sobeys.com/en/recipes/curry-grilled-salmon-with-creamy-cucumber-sauce/\">Get the recipe.</a></p><h3>Grilled Scallops with Curry Coconut Sauce</h3><p>Scallops + lime juice + curry powder or chana masala + coconut milk + soy sauce. <a href=\"https://www.sobeys.com/en/recipes/grilled-scallops-with-curry-coconut-sauce/\">Get the recipe.</a></p><h3>Grilled Scallops with Mango Curry Glaze</h3><p>Scallops + lime juice + mango curry BBQ sauce or mango chutney + chopped chives.&nbsp;<a href=\"https://www.sobeys.com/en/recipes/grilled-scallops-with-mango-curry-glaze\">Get the recipe</a></p><h3>Pork Vindaloo with Vegetable Kabobs</h3><p>Cubed pork tenderloin + tamarind chutney (6 tbsp) + minced garlic (5-6 cloves) + red chili flakes (1/2 tsp) + freshly chopped cilantro for garnish</p><h3>Butter Chicken Kabobs</h3><p>Air-chilled chicken breast cubes + butter chicken cooking sauce (6 tbsp) + melted butter (2 tbsp) + garam masala (1/2 tsp) + freshly chopped cilantro (for garnish)</p><h3>Beef Bihari Tikka</h3><p>Cubed beef tenderloin + red onion + bell peppers + tikka masala (6 tbsp) + bihari kabob masala (1 ½ tsp) + chopped mint leaves + juice of half a lemon</p><h3>Hariyali Veggie Kabobs</h3><p>Paneer cheese + bell peppers + red onion + coriander chutney (6 tbsp) + cumin seeds (1/2 tsp) + yogurt (3 tbsp) + curry powder (1/2 tsp) + ghee (clarified butter 1 tbsp)</p><h3>Chettinad-Style Fish Kabob</h3><p>Cubed halibut or salmon + Madras cooking sauce (5 tbsp) + curry leaves (10-15) + mustard seeds (1/4 tsp) + unsweetened coconut flakes for garnish</p><h3>How to cook kabobs on the grill</h3><p></p><p>Whether your favourite kabob is beef, pork, chicken, lamb, or seafood, we’ve got grilling tips, cooking temperatures, and tasty ideas for you to keep in mind for the best kabobs ever. It’s like takeout, only better.</p><ul><li>Using bamboo skewers? Soak them in water for 30 minutes to avoid flare-ups.</li><li>Cook on grill at range of 190°C to 230°C (375°F to 450°F).</li><li>Charcoal grill? Move food closer to or away from hottest coals as needed.</li></ul><h3>Cooking time for skewers</h3><ol><li>The timing will vary based on temperature and protein, but eight to 10 minutes is a suitable time to start checking for doneness.</li><li><strong>Tip:</strong>&nbsp;Have a&nbsp;<a href=\"/articles/how-to-grill-skewers-and-kabobs-101/\">meat thermometer handy</a>. Safe internal temperatures vary for each protein type, and it will give you the best indication of doneness.</li></ol><h3>How to use marinades</h3><p>Small cuts of meat and boneless poultry, like you would have for skewers, need just an hour or two to marinate, and very little chunks of meat, vegetables, firm tofu, and tender fish only require up to 30 minutes. Shellfish such as shrimp should not be marinated for more than 30 minutes; any longer than that and you risk making them tough. Stay food safe by discarding any marinade that has been in contact with raw meat. Making a marinade without a recipe? Here’s how: The basic marinade is a combination of acid, oil, seasonings, and salt, although you can omit the acid if tenderizing isn’t the goal. While the proportions are flexible, the basic formula includes one part oil, one part acid, one to two parts seasoning, and salt and pepper to taste. Adjust the ratio of acid to oil depending on how much you want it to break down any toughness in the main ingredient. For more information on marinades and kabob grilling tips and tricks, visit our How to&nbsp;<a href=\"/articles/how-to-grill-skewers-and-kabobs-101/\">Grill Kabobs &amp; Skewers 101</a>&nbsp;article.</p>",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "India",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/01/Kabobs-from-around-the-world.jpg5",
                          "imagePosition": "left"
                      }
                  ],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Get started with Go global with grilled skewers and kabobs and unlock helpful tips, actionable advice, and best practices to enhance your expertise quickly.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Go global with grilled skewers and kabobs | Sobeys Inc.",
                  "objectID": "08752f16-f677-4ba2-8f87-3ca290964174",
                  "orderNow": "",
                  "pageSlug": "go-global-with-grilled-skewers-and-kabobs",
                  "postedBy": "",
                  "postedDate": 1749956151,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Go global with grilled skewers and kabobs",
                  "updatedAt": 1749956151,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "BBQ-on-a-budget ideas"
                      },
                      "category": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Summer"
                          },
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Planning"
                          }
                      ],
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "bbq-on-a-budget-ideas"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "BBQ-on-a-budget ideas"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "<p>Looking for affordable summer BBQ’ing ideas on a budget that are value-based to help you feed a crowd? We’ve got fan favourite spend and save options lined up to help get your summer party started right!</p>\n",
                  "articleList": [
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/summer-menu-ideas.jpg",
                          "postedDate": 1683158400,
                          "slug": "fresh-takes-summer-menu-ideas",
                          "title": "Fresh takes: summer menu ideas",
                          "videoThumbnail": ""
                      },
                      {
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/frozen-cocktails.jpg",
                          "postedDate": 1683158400,
                          "slug": "frozen-cocktail-recipes",
                          "title": "Keeping it cool: Frozen cocktail recipes with a twist",
                          "videoThumbnail": ""
                      }
                  ],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/bbq-budget-idea.jpg",
                  "bannerText": "BBQ-on-a-budget ideas",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "articles/bbq-on-a-budget-ideas",
                  "category": [
                      "Summer",
                      "Meal Planning"
                  ],
                  "createdAt": 1746725208,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [
                      {
                          "bottomDescription": null,
                          "description": "<p>Head to the Maritimes and sink your teeth into a <a href=\"https://www.sobeys.com/en/recipes/chive-lime-shrimp-rolls/\">Chive-Lime Shrimp Roll</a>&nbsp;, featuring a golden brioche bun filled with cooked Canadian cold-water shrimp dressed up with chives, mayo, and lime juice. One bite and you’ll wonder why you didn’t try these sooner!</p>",
                          "herotitle": "Save: Chive-Lime Shrimp Rolls",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/shrimp-roll.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Bring home a catch with an amazing <a href=\"/recipes/chive-lime-lobster-rolls/\">homemade lobster roll</a>&nbsp;that you can dress up with garlic butter and all the fixings. The world’s your oyster.</p>",
                          "herotitle": "Spend: Chive-Lime Lobster Rolls",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/lobster-roll.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>There’s a world of flavour in our Meat Dept. with fresh sausages galore, including mild and spicy Italian, turkey, chicken and herbed. When they’re hot off the grill and&nbsp;<a href=\"/articles/how-to-host-a-hot-dog-bar-party/\">topped with anything</a>&nbsp;from homemade chutneys to pickles to relishes, you’ve got a wallet- and family-friendly BBQ option that everyone will dig into.</p>",
                          "herotitle": "Save: Grilled fresh sausages and hot dogs",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/sausage-and-hot-dogs.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Go big on flavour and stretch your grilled steak or Nagano pork cuts by slicing and serving with an array of awesome options family style on a generous platter. These can include any of the quick and easy sauces, fresh salads, or dishes in our <a href=\"/articles/fresh-five-easy-summer-recipes/\">Fresh Five </a>options, or any one of these flavourful&nbsp;<a href=\"/articles/veggie-sides-in-under-30/\">grilled veggie sides</a>. With this option, the veg, grains, and sauces get equal billing to the meat.</p>",
                          "herotitle": "Spend: Family-style grilled meats",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/grilled-meat.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Need to feed a crowd with something delicious that won’t break the bank? This&nbsp;<a href=\"/recipes/bbq-pulled-portuguese-style-chicken-sandwich/\">BBQ Pulled Portuguese-Style Chicken Sandwich&nbsp;</a>is just the thing. Take a tasty shortcut by using one of our Panache Flattened Portuguese-Style Chickens: Grill it, shred the meat, add in some tasty pre-made condiments, plus some homemade quick pickled onions, and pile onto pillowy brioche buns for a filling, fast dinner.</p>",
                          "herotitle": "Save: BBQ Pulled Portuguese-Style Chicken Sandwich",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/bbq-pulled-chicken-sandwich.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Grab a family-size package of chicken thighs and make these juicy, flavourful&nbsp;<a href=\"/recipes/paprika-grilled-chicken-thighs-corn/\">Paprika Grilled Chicken Thighs &amp; Corn</a>&nbsp;for your next summer gathering. The best part? They’re ready in 20 minutes, and this recipe serves six!</p>",
                          "herotitle": "Spend: Grilled chicken pieces",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/grilled-chicken-piece.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Repurpose fresh sausage by turning mild (or spicy, if you prefer) Italian sausage into <a href=\"/recipes/mild-italian-sausage-burger/\">quick and easy burgers.</a>&nbsp;The meat is pre-seasoned for you, so all you have to do is take the meat out of the casings, form into patties, grill, top, and devour. In 20 minutes, you’ve got delicious burgers for your family.</p>",
                          "herotitle": "Save: Sausage burgers",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/suasage-burgers.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Go gourmet with these <a href=\"/recipes/japanese-style-salmon-burger/\">Japanese-style salmon fillet burgers&nbsp;</a>dressed up with pickled ginger, wasabi, and sesame seeds. A fresh take on the usual burger fare that’s sure to please.</p>",
                          "herotitle": "Spend: Salmon fillet burgers",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/salmon-fillet-burger.jpg",
                          "imagePosition": "left"
                      }
                  ],
                  "heroTilesArticle": [
                      {
                          "description": "<p>Head to the Maritimes and sink your teeth into a <a href=\"https://www.sobeys.com/en/recipes/chive-lime-shrimp-rolls/\">Chive-Lime Shrimp Roll</a>&nbsp;, featuring a golden brioche bun filled with cooked Canadian cold-water shrimp dressed up with chives, mayo, and lime juice. One bite and you’ll wonder why you didn’t try these sooner!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "Deep dive into seafood rolls",
                          "herotitle": "Save: Chive-Lime Shrimp Rolls",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/shrimp-roll.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Bring home a catch with an amazing <a href=\"/recipes/chive-lime-lobster-rolls/\">homemade lobster roll</a>&nbsp;that you can dress up with garlic butter and all the fixings. The world’s your oyster.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Spend: Chive-Lime Lobster Rolls",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/lobster-roll.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>There’s a world of flavour in our Meat Dept. with fresh sausages galore, including mild and spicy Italian, turkey, chicken and herbed. When they’re hot off the grill and&nbsp;<a href=\"/articles/how-to-host-a-hot-dog-bar-party/\">topped with anything</a>&nbsp;from homemade chutneys to pickles to relishes, you’ve got a wallet- and family-friendly BBQ option that everyone will dig into.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "Carnivore’s delight",
                          "herotitle": "Save: Grilled fresh sausages and hot dogs",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/sausage-and-hot-dogs.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Go big on flavour and stretch your grilled steak or Nagano pork cuts by slicing and serving with an array of awesome options family style on a generous platter. These can include any of the quick and easy sauces, fresh salads, or dishes in our <a href=\"/articles/fresh-five-easy-summer-recipes/\">Fresh Five </a>options, or any one of these flavourful&nbsp;<a href=\"/articles/veggie-sides-in-under-30/\">grilled veggie sides</a>. With this option, the veg, grains, and sauces get equal billing to the meat.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Spend: Family-style grilled meats",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/grilled-meat.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Need to feed a crowd with something delicious that won’t break the bank? This&nbsp;<a href=\"/recipes/bbq-pulled-portuguese-style-chicken-sandwich/\">BBQ Pulled Portuguese-Style Chicken Sandwich&nbsp;</a>is just the thing. Take a tasty shortcut by using one of our Panache Flattened Portuguese-Style Chickens: Grill it, shred the meat, add in some tasty pre-made condiments, plus some homemade quick pickled onions, and pile onto pillowy brioche buns for a filling, fast dinner.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "Grilled chicken two ways",
                          "herotitle": "Save: BBQ Pulled Portuguese-Style Chicken Sandwich",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/bbq-pulled-chicken-sandwich.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Grab a family-size package of chicken thighs and make these juicy, flavourful&nbsp;<a href=\"/recipes/paprika-grilled-chicken-thighs-corn/\">Paprika Grilled Chicken Thighs &amp; Corn</a>&nbsp;for your next summer gathering. The best part? They’re ready in 20 minutes, and this recipe serves six!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Spend: Grilled chicken pieces",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/grilled-chicken-piece.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Repurpose fresh sausage by turning mild (or spicy, if you prefer) Italian sausage into <a href=\"/recipes/mild-italian-sausage-burger/\">quick and easy burgers.</a>&nbsp;The meat is pre-seasoned for you, so all you have to do is take the meat out of the casings, form into patties, grill, top, and devour. In 20 minutes, you’ve got delicious burgers for your family.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "Homemade burgers: Pick your protein",
                          "herotitle": "Save: Sausage burgers",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/suasage-burgers.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Go gourmet with these <a href=\"/recipes/japanese-style-salmon-burger/\">Japanese-style salmon fillet burgers&nbsp;</a>dressed up with pickled ginger, wasabi, and sesame seeds. A fresh take on the usual burger fare that’s sure to please.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Spend: Salmon fillet burgers",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2023/05/salmon-fillet-burger.jpg",
                          "imagePosition": "left"
                      }
                  ],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Plan an amazing BBQ on a budget with creative recipes and tips. Get inspired to throw a flavourful outdoor feast without breaking the bank.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "",
                  "objectID": "08373a73-30f7-475d-a42d-b4fb4c96dc74",
                  "orderNow": "",
                  "pageSlug": "bbq-on-a-budget-ideas",
                  "postedBy": "",
                  "postedDate": 1747285456,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "Related Articles",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "BBQ-on-a-budget ideas",
                  "updatedAt": 1747285456,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Cooler Dinner Ideas for the Summer"
                      },
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "cooler-dinner-ideas-summer"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Cooler Dinner Ideas for the Summer"
                      }
                  },
                  "_score": 62.79,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "",
                  "articleList": [],
                  "articleType": "recipe-list",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/05/Cooler-Dinner-Ideas-for-the-Summer.jpg",
                  "bannerText": "Cooler Dinner Ideas for the Summer",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "",
                  "category": [],
                  "createdAt": 1748008084,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [],
                  "heroTilesArticle": [],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "<p>This summer, breeze through mealtime with our delightful cold dinner ideas that are as easy to prepare as they are delicious. From Thai-inspired mango chicken lettuce wraps to a classic Niçoise salad, these no-bake summer recipes are perfect for savouring the season’s best flavours, even in the thick of a heatwave. So, step away from the oven and let’s dive into some deliciously chilled dinners!</p>\n",
                  "metaDescription": "<p>Get started with Cooler Dinner Ideas for the Summer and unlock helpful tips, actionable advice, and best practices to enhance your expertise quickly.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Cooler Dinner Ideas for the Summer | Sobeys Inc.",
                  "objectID": "03a1ba71-68b1-4d9d-bc75-6679947a79a1",
                  "orderNow": "",
                  "pageSlug": "cooler-dinner-ideas-summer",
                  "postedBy": "",
                  "postedDate": 1749790741,
                  "productList": [],
                  "recipeList": [
                      {
                          "description": "<p>A classic for a reason, the&nbsp;<a href=\"/recipes/classic-nicoise-salad/\">Niçoise Salad</a>&nbsp;is a French gem that’s parfait for summer. Crunchy green beans, ripe tomatoes, baby potatoes, hard-boiled eggs, and olives are all brought together by a light vinaigrette and topped with chicken (or other protein of your choice). This salad is not only a feast for the eyes but also a delicious mix of textures and flavours that will transport you to the sun-soaked shores of the Mediterranean.</p>",
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/nicoise-salad-with-beans.jpg",
                          "slug": "classic-nicoise-salad",
                          "title": "Classic Niçoise Salad"
                      },
                      {
                          "description": "<p>Pickle lovers, this potato salad recipe is for you. Alongside the usual culprits – potatoes, mayo, diced celery and green onion – it calls for the baby dills and pickle brine for a tantalizingly tangy flavour. Hard-boiled eggs add extra substance to your plate. (Bonus: it tastes even better the next day.)</p>",
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/dill_pickle_potato_salad.jpg",
                          "slug": "dill-pickle-potato-salad",
                          "title": "Dill Pickle Potato Salad"
                      },
                      {
                          "description": "<p>Ceviche gets a fruity and fresh update in our dish. Pre-cooked and peeled shrimp, along with juicy peaches, are marinated in a zesty lime and cilantro dressing, creating a sweet and tangy combination that’s both invigorating and satisfying. Garnish with crumbled roasted seaweed snacks to enhance the overall flavour (and wow factor). Our&nbsp;<a href=\"/recipes/grilled-shrimp-and-peach-ceviche/\">Grilled Shrimp &amp; Peach Ceviche</a>&nbsp;can be made ahead of time, making it a convenient dinner idea that works equally well for a busy work night or summer party.</p>",
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Shrimp-and-PeachCeviche.jpg",
                          "slug": "grilled-shrimp-and-peach-ceviche",
                          "title": "Shrimp and Peach Ceviche"
                      },
                      {
                          "description": "<p>Cool down with our&nbsp;<a href=\"/recipes/thai-inspired-rice-noodle-salad/\">Thai-inspired Rice Noodle Salad</a>, a vegetarian dish that won’t heat up your kitchen!. Rice noodles are tossed with a mix of fresh veggies and mango mixed with a tangy vinaigrette dressing. Topped with crunchy peanuts, this salad will keep you coming back for more.</p>",
                          "image": "/content/dam/empire/sobeys/assets/images/uploads/2025/01/thai-rice-noodles.jpg",
                          "slug": "thai-inspired-rice-noodle-salad",
                          "title": "Thai-Inspired Rice Noodle Salad"
                      }
                  ],
                  "relatedArticles": "",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Cooler Dinner Ideas for the Summer",
                  "updatedAt": 1749790741,
                  "videoThumbnail": "",
                  "videoUrl": ""
              },
              {
                  "_highlightResult": {
                      "bannerText": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Choose Canadian Seafood"
                      },
                      "category": [
                          {
                              "matchLevel": "none",
                              "matchedWords": [],
                              "value": "Meal Planning"
                          }
                      ],
                      "pageSlug": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "choose-canadian-seafood"
                      },
                      "subHeadingDescription": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "subheading": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": ""
                      },
                      "title": {
                          "matchLevel": "none",
                          "matchedWords": [],
                          "value": "Choose Canadian Seafood"
                      }
                  },
                  "_score": 62.31,
                  "additionalKeywords": "",
                  "articleInitialImage": "",
                  "articleInitialText": "",
                  "articleList": [],
                  "articleType": "article-page",
                  "bannerCode": [
                      "Sobeys"
                  ],
                  "bannerImage": "/content/dam/empire/sobeys/assets/images/uploads/2022/09/choose-canadian_seafood.jpg",
                  "bannerText": "Choose Canadian Seafood",
                  "blockQuotationElement": "",
                  "bottomDescription": "",
                  "canonicalUrl": "articles/choose-canadian-seafood",
                  "category": [
                      "Meal Planning"
                  ],
                  "createdAt": 1742291737,
                  "description": "",
                  "discoverMoreInspiration": "",
                  "discoverMoreInspirationurl": "",
                  "faqTitle": "",
                  "faqs": [],
                  "heading": "",
                  "headingType": "",
                  "heroBannerWithCta": [],
                  "heroTiles": [
                      {
                          "bottomDescription": null,
                          "description": "<span>Get hooked on Canadian seafood! We work hard to reel in a variety of quality, Canadian fish and seafood from coast to coast. If you’re looking for new protein staples or want to add some variety to your mid-week meals, be sure to catch these fantastic Canadian options.</span>",
                          "herotitle": "",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/10/choose__canadian-seafood.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p><span class=\"s1\">Halibut</span>&nbsp;is known for its firm, flaky texture and mild, slightly sweet flavour. Sourced from the Atlantic Ocean, our fresh, first-of-the-season halibut is a crowd favourite. Whether it’s grilled, pan-seared, roasted or baked, this versatile white fish makes for a simple yet delicious meal every time.</p>",
                          "herotitle": "Halibut",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Halibut-101.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Caught from the cold, clear waters of the Atlantic coast, our fresh lobster is a true delicacy, prized for its sweet, tender meat and rich flavour. Whether steamed, grilled or boiled, this premium shellfish is a showstopper in any meal.</p>",
                          "herotitle": "Lobster",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Lobster.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Our wild-caught sockeye salmon is a seafood lover’s favourite, known for its deep red colour, firm texture and rich flavour. Perfect for grilling, roasting or pan-searing, sockeye salmon shines with simple seasonings like lemon, dill and garlic. Serve it as a hearty filet, flake it into a salad, or add it to pasta for a fresh, flavourful meal that you’ll want to make again and again!</p>",
                          "herotitle": "Sockeye Salmon",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Sockeye_Salmon.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Our fresh haddock has a mild flavour, delicate texture and tender, flaky bite, making it a great choice for a variety of dishes. Whether lightly battered and fried for classic fish and chips, gently poached in a creamy chowder, or grilled with bold seasonings and sauces, this versatile fish is a delicious addition to any dinner menu.</p>",
                          "herotitle": "Haddock",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Haddock_.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Cod is a staple in seafood cuisine, loved for its mild flavour, firm texture, and delicate flakiness. This popular white fish is perfect for pan-searing, roasting, or baking and works beautifully in many dishes. Its subtle taste pairs well with a wide range of seasonings, sauces, and sides, making it a go-to choice for an easy, delicious meal.</p><p><b>Note:</b>&nbsp;Atlantic Cod is only sold in Newfoundland</p>",
                          "herotitle": "Cod",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Spiced_Cod_with_-Orange_and_Pepper_Salad.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Pickerel is a delicate freshwater fish with a mild flavour and a firm yet tender texture. Its subtle sweetness makes it a great canvas for both light and bold seasonings and sauces. From classic pan-fried filets to flavourful fish tacos or hearty stews, pickerel is a fantastic choice if you are looking to explore beyond more common seafood options.</p>",
                          "herotitle": "Pickerel",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/pickerel-baked-dish.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "bottomDescription": null,
                          "description": "<p>Mussels are popular among seafood lovers, known for their tender texture and naturally sweet, briny flavour. They are incredibly versatile and cook quickly, making them perfect for steaming, sautéing, or adding to rich broths and pasta dishes. Whether served in a classic white wine and garlic sauce or a hearty tomato-based stew, mussels absorb bold flavours beautifully for a tasty experience.</p>",
                          "herotitle": "Mussels",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/BeerBaconMussels.jpg",
                          "imagePosition": "left"
                      }
                  ],
                  "heroTilesArticle": [
                      {
                          "description": "<span>Get hooked on Canadian seafood! We work hard to reel in a variety of quality, Canadian fish and seafood from coast to coast. If you’re looking for new protein staples or want to add some variety to your mid-week meals, be sure to catch these fantastic Canadian options.</span>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2022/10/choose__canadian-seafood.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p><span class=\"s1\">Halibut</span>&nbsp;is known for its firm, flaky texture and mild, slightly sweet flavour. Sourced from the Atlantic Ocean, our fresh, first-of-the-season halibut is a crowd favourite. Whether it’s grilled, pan-seared, roasted or baked, this versatile white fish makes for a simple yet delicious meal every time.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Halibut",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Halibut-101.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Caught from the cold, clear waters of the Atlantic coast, our fresh lobster is a true delicacy, prized for its sweet, tender meat and rich flavour. Whether steamed, grilled or boiled, this premium shellfish is a showstopper in any meal.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Lobster",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Lobster.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Our wild-caught sockeye salmon is a seafood lover’s favourite, known for its deep red colour, firm texture and rich flavour. Perfect for grilling, roasting or pan-searing, sockeye salmon shines with simple seasonings like lemon, dill and garlic. Serve it as a hearty filet, flake it into a salad, or add it to pasta for a fresh, flavourful meal that you’ll want to make again and again!</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Sockeye Salmon",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Sockeye_Salmon.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Our fresh haddock has a mild flavour, delicate texture and tender, flaky bite, making it a great choice for a variety of dishes. Whether lightly battered and fried for classic fish and chips, gently poached in a creamy chowder, or grilled with bold seasonings and sauces, this versatile fish is a delicious addition to any dinner menu.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Haddock",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Haddock_.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Cod is a staple in seafood cuisine, loved for its mild flavour, firm texture, and delicate flakiness. This popular white fish is perfect for pan-searing, roasting, or baking and works beautifully in many dishes. Its subtle taste pairs well with a wide range of seasonings, sauces, and sides, making it a go-to choice for an easy, delicious meal.</p><p><b>Note:</b>&nbsp;Atlantic Cod is only sold in Newfoundland</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Cod",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/Spiced_Cod_with_-Orange_and_Pepper_Salad.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Pickerel is a delicate freshwater fish with a mild flavour and a firm yet tender texture. Its subtle sweetness makes it a great canvas for both light and bold seasonings and sauces. From classic pan-fried filets to flavourful fish tacos or hearty stews, pickerel is a fantastic choice if you are looking to explore beyond more common seafood options.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Pickerel",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/pickerel-baked-dish.jpg",
                          "imagePosition": "left"
                      },
                      {
                          "description": "<p>Mussels are popular among seafood lovers, known for their tender texture and naturally sweet, briny flavour. They are incredibly versatile and cook quickly, making them perfect for steaming, sautéing, or adding to rich broths and pasta dishes. Whether served in a classic white wine and garlic sauce or a hearty tomato-based stew, mussels absorb bold flavours beautifully for a tasty experience.</p>",
                          "heroBottomContent": "",
                          "heroHeaderContent": null,
                          "heroHeading": "",
                          "herotitle": "Mussels",
                          "imagePath": "/content/dam/empire/sobeys/assets/images/uploads/2025/03/BeerBaconMussels.jpg",
                          "imagePosition": "left"
                      }
                  ],
                  "howToDescription": "",
                  "howToImage": "",
                  "initialText": "",
                  "metaDescription": "<p>Everything you need to know about Choose Canadian Seafood, explained simply. Get expert insights, practical examples, and useful applications.</p>\n",
                  "metaKeywords": "",
                  "metaTitle": "Choose Canadian Seafood | Sobeys Inc.",
                  "objectID": "807d98ff-627f-45a8-aff8-cc3d43455222",
                  "orderNow": "",
                  "pageSlug": "choose-canadian-seafood",
                  "postedBy": "",
                  "postedDate": 1662508800,
                  "productList": [],
                  "recipeList": [],
                  "relatedArticles": "",
                  "subHeadingDescription": "",
                  "subheading": "",
                  "title": "Choose Canadian Seafood",
                  "updatedAt": 1749790214,
                  "videoThumbnail": "",
                  "videoUrl": ""
              }
          ],
          "hitsPerPage": 30,
          "index": "dxp_articles_en",
          "nbHits": 18,
          "nbPages": 1,
          "page": 0,
          "processingTimeMS": 2,
          "processingTimingsMS": {
              "_request": {
                  "roundTrip": 324
              },
              "afterFetch": {
                  "format": {
                      "total": 1
                  }
              },
              "getIdx": {
                  "load": {
                      "total": 1
                  },
                  "total": 1
              },
              "total": 2
          },
          "renderingContent": {},
          "serverTimeMS": 27
      }
  },
  "pathQueue": [
      "/recipes/my-recipe-lists",
      "/recipes",
      "/recipes/swirly-eggnog-loaf"
  ],
  "search": {
      "queryValue": "",
      "queryID": {
          "products": "",
          "recipes": "",
          "articles": ""
      }
  }
}


export const MockSelectedStore = {
    "data": {
        "locationName": "Sobeys Stellarton",
        "locationNameFrench": null,
        "slug": "sobeys-stellarton",
        "_geoloc": {
            "lat": 45.5558,
            "lng": -62.6598
        },
        "address": {
            "address1": "293 Foord Street",
            "address2": "",
            "intersection": null,
            "street": null,
            "city": "Stellarton",
            "province": "NS",
            "postalCode": "B0K1S0",
            "phone": "9027551830"
        },
        "storeNumber": "0100",
        "region": [
            "Nova Scotia"
        ],
        "management": {
            "authorityType": "manager",
            "storeOwner": "",
            "storeManager": "Suzanne Horner",
            "storeManagerPhoto": "",
            "firstName": null,
            "lastName": null,
            "jobTitle": null
        },
        "phoneDetails": {
            "phone": "9027551830",
            "phone2": null,
            "email": null,
            "fax": "(902) 755-7699"
        },
        "hours": {
            "is24Hours": false,
            "holidayHours": [
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Canada Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Christmas Eve",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "7:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Christmas Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Boxing Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "New Years Eve",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "7:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "New Years Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Provincial Holiday",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Good Friday",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Easter Sunday",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Canada Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Labor Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Thanksgiving Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Remembrance Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Christmas Eve",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "7:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Christmas Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Boxing Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "New Years Eve",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "7:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "New Years Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Family Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Easter Sunday",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Canada Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Labor Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Thanksgiving Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Remembrance Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Christmas Eve",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "7:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Christmas Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Boxing Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "New Years Eve",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "7:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "New Years Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Family Day/Islander Day/Heritage Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Good Friday",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Easter Sunday",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Victoria Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Canada Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Civic Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Labor Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Thanksgiving Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Remembrance Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Christmas Eve",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "7:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Christmas Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Boxing Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "New Years Eve",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "7:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "New Years Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Family Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Good Friday",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": true,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": true,
                    "recurring": false
                },
                {
                    "name": null,
                    "event": null,
                    "date": null,
                    "holidayName": "Victoria Day",
                    "holidayDate": null,
                    "isRecurring": false,
                    "isClosed": false,
                    "openTime": "12:00 AM",
                    "closeTime": "null",
                    "hours": "",
                    "closed": false,
                    "recurring": false
                }
            ],
            "storeHours": {
                "THURSDAY": "7:00 a.m. to 9:00 p.m.",
                "MONDAY": "7:00 a.m. to 9:00 p.m.",
                "SUNDAY": "8:00 a.m. to 9:00 p.m.",
                "TUESDAY": "7:00 a.m. to 9:00 p.m.",
                "SATURDAY": "7:00 a.m. to 9:00 p.m.",
                "FRIDAY": "7:00 a.m. to 9:00 p.m.",
                "WEDNESDAY": "7:00 a.m. to 9:00 p.m."
            },
            "deliveryHours": {
                "THURSDAY": "8:00 am to 8:00 pm",
                "MONDAY": "8:00 am to 8:00 pm",
                "SUNDAY": "9:00 am to 8:00 pm",
                "TUESDAY": "8:00 am to 8:00 pm",
                "SATURDAY": "8:00 am to 8:00 pm",
                "FRIDAY": "8:00 am to 8:00 pm",
                "WEDNESDAY": "8:00 am to 8:00 pm"
            },
            "pickupHours": {
                "THURSDAY": "8:00 am to 8:00 pm",
                "MONDAY": "8:00 am to 8:00 pm",
                "SUNDAY": "9:00 am to 8:00 pm",
                "TUESDAY": "8:00 am to 8:00 pm",
                "SATURDAY": "8:00 am to 8:00 pm",
                "FRIDAY": "8:00 am to 8:00 pm",
                "WEDNESDAY": "8:00 am to 8:00 pm"
            }
        },
        "departments": [
            {
                "type": "undefined",
                "showDepartmentDetails": true,
                "showCustomCTA": false,
                "phone": "",
                "fax": "",
                "email": "",
                "latest_attachments": null,
                "tollFreePhone": null,
                "licenseNumber": null,
                "manager": {
                    "name": null,
                    "photo": null,
                    "proprietor": {
                        "name": null,
                        "contact": {
                            "phone": null,
                            "vp": null
                        },
                        "address": {
                            "address1": null,
                            "address2": null,
                            "intersection": null,
                            "street": null,
                            "city": null,
                            "province": null,
                            "postalCode": null,
                            "phone": null
                        }
                    }
                },
                "is24h": true,
                "hours": {
                    "sunday": "",
                    "monday": "",
                    "tuesday": "",
                    "wednesday": "",
                    "thursday": "",
                    "friday": "",
                    "saturday": "",
                    "id": null,
                    "day": null,
                    "hours": null,
                    "is24Hours": null,
                    "beginingTime": 0,
                    "endingTime": 0,
                    "closed": false,
                    "openedAllday": false
                },
                "attachments": null,
                "exceptionHoursList": null,
                "exceptionHours": null,
                "description": null,
                "certificate": null,
                "ctaText": null,
                "ctaURL": null,
                "ctaTarget": null,
                "ariaLabel": null,
                "sunday": "",
                "friday": "",
                "monday": "",
                "wednesday": "",
                "thursday": "",
                "saturday": "",
                "tuesday": ""
            },
            {
                "type": "undefined",
                "showDepartmentDetails": true,
                "showCustomCTA": false,
                "phone": "",
                "fax": "",
                "email": "",
                "latest_attachments": null,
                "tollFreePhone": null,
                "licenseNumber": null,
                "manager": {
                    "name": null,
                    "photo": null,
                    "proprietor": {
                        "name": null,
                        "contact": {
                            "phone": null,
                            "vp": null
                        },
                        "address": {
                            "address1": null,
                            "address2": null,
                            "intersection": null,
                            "street": null,
                            "city": null,
                            "province": null,
                            "postalCode": null,
                            "phone": null
                        }
                    }
                },
                "is24h": true,
                "hours": {
                    "sunday": "",
                    "monday": "",
                    "tuesday": "",
                    "wednesday": "",
                    "thursday": "",
                    "friday": "",
                    "saturday": "",
                    "id": null,
                    "day": null,
                    "hours": null,
                    "is24Hours": null,
                    "beginingTime": 0,
                    "endingTime": 0,
                    "closed": false,
                    "openedAllday": false
                },
                "attachments": null,
                "exceptionHoursList": null,
                "exceptionHours": null,
                "description": null,
                "certificate": null,
                "ctaText": null,
                "ctaURL": null,
                "ctaTarget": null,
                "ariaLabel": null,
                "sunday": "",
                "friday": "",
                "monday": "",
                "wednesday": "",
                "thursday": "",
                "saturday": "",
                "tuesday": ""
            },
            {
                "type": "undefined",
                "showDepartmentDetails": true,
                "showCustomCTA": false,
                "phone": "",
                "fax": "",
                "email": "",
                "latest_attachments": null,
                "tollFreePhone": null,
                "licenseNumber": null,
                "manager": {
                    "name": null,
                    "photo": null,
                    "proprietor": {
                        "name": null,
                        "contact": {
                            "phone": null,
                            "vp": null
                        },
                        "address": {
                            "address1": null,
                            "address2": null,
                            "intersection": null,
                            "street": null,
                            "city": null,
                            "province": null,
                            "postalCode": null,
                            "phone": null
                        }
                    }
                },
                "is24h": true,
                "hours": {
                    "sunday": "",
                    "monday": "",
                    "tuesday": "",
                    "wednesday": "",
                    "thursday": "",
                    "friday": "",
                    "saturday": "",
                    "id": null,
                    "day": null,
                    "hours": null,
                    "is24Hours": null,
                    "beginingTime": 0,
                    "endingTime": 0,
                    "closed": false,
                    "openedAllday": false
                },
                "attachments": null,
                "exceptionHoursList": null,
                "exceptionHours": null,
                "description": null,
                "certificate": null,
                "ctaText": null,
                "ctaURL": null,
                "ctaTarget": null,
                "ariaLabel": null,
                "sunday": "",
                "friday": "",
                "monday": "",
                "wednesday": "",
                "thursday": "",
                "saturday": "",
                "tuesday": ""
            },
            {
                "type": "undefined",
                "showDepartmentDetails": true,
                "showCustomCTA": false,
                "phone": "",
                "fax": "",
                "email": "",
                "latest_attachments": null,
                "tollFreePhone": null,
                "licenseNumber": null,
                "manager": {
                    "name": null,
                    "photo": null,
                    "proprietor": {
                        "name": null,
                        "contact": {
                            "phone": null,
                            "vp": null
                        },
                        "address": {
                            "address1": null,
                            "address2": null,
                            "intersection": null,
                            "street": null,
                            "city": null,
                            "province": null,
                            "postalCode": null,
                            "phone": null
                        }
                    }
                },
                "is24h": true,
                "hours": {
                    "sunday": "",
                    "monday": "",
                    "tuesday": "",
                    "wednesday": "",
                    "thursday": "",
                    "friday": "",
                    "saturday": "",
                    "id": null,
                    "day": null,
                    "hours": null,
                    "is24Hours": null,
                    "beginingTime": 0,
                    "endingTime": 0,
                    "closed": false,
                    "openedAllday": false
                },
                "attachments": null,
                "exceptionHoursList": null,
                "exceptionHours": null,
                "description": null,
                "certificate": null,
                "ctaText": null,
                "ctaURL": null,
                "ctaTarget": null,
                "ariaLabel": null,
                "sunday": "",
                "friday": "",
                "monday": "",
                "wednesday": "",
                "thursday": "",
                "saturday": "",
                "tuesday": ""
            },
            {
                "type": "undefined",
                "showDepartmentDetails": true,
                "showCustomCTA": false,
                "phone": "",
                "fax": "",
                "email": "",
                "latest_attachments": null,
                "tollFreePhone": null,
                "licenseNumber": null,
                "manager": {
                    "name": null,
                    "photo": null,
                    "proprietor": {
                        "name": null,
                        "contact": {
                            "phone": null,
                            "vp": null
                        },
                        "address": {
                            "address1": null,
                            "address2": null,
                            "intersection": null,
                            "street": null,
                            "city": null,
                            "province": null,
                            "postalCode": null,
                            "phone": null
                        }
                    }
                },
                "is24h": true,
                "hours": {
                    "sunday": "",
                    "monday": "",
                    "tuesday": "",
                    "wednesday": "",
                    "thursday": "",
                    "friday": "",
                    "saturday": "",
                    "id": null,
                    "day": null,
                    "hours": null,
                    "is24Hours": null,
                    "beginingTime": 0,
                    "endingTime": 0,
                    "closed": false,
                    "openedAllday": false
                },
                "attachments": null,
                "exceptionHoursList": null,
                "exceptionHours": null,
                "description": null,
                "certificate": null,
                "ctaText": null,
                "ctaURL": null,
                "ctaTarget": null,
                "ariaLabel": null,
                "sunday": "",
                "friday": "",
                "monday": "",
                "wednesday": "",
                "thursday": "",
                "saturday": "",
                "tuesday": ""
            },
            {
                "type": "undefined",
                "showDepartmentDetails": true,
                "showCustomCTA": false,
                "phone": "",
                "fax": "",
                "email": "",
                "latest_attachments": null,
                "tollFreePhone": null,
                "licenseNumber": null,
                "manager": {
                    "name": null,
                    "photo": null,
                    "proprietor": {
                        "name": null,
                        "contact": {
                            "phone": null,
                            "vp": null
                        },
                        "address": {
                            "address1": null,
                            "address2": null,
                            "intersection": null,
                            "street": null,
                            "city": null,
                            "province": null,
                            "postalCode": null,
                            "phone": null
                        }
                    }
                },
                "is24h": true,
                "hours": {
                    "sunday": "",
                    "monday": "",
                    "tuesday": "",
                    "wednesday": "",
                    "thursday": "",
                    "friday": "",
                    "saturday": "",
                    "id": null,
                    "day": null,
                    "hours": null,
                    "is24Hours": null,
                    "beginingTime": 0,
                    "endingTime": 0,
                    "closed": false,
                    "openedAllday": false
                },
                "attachments": null,
                "exceptionHoursList": null,
                "exceptionHours": null,
                "description": null,
                "certificate": null,
                "ctaText": null,
                "ctaURL": null,
                "ctaTarget": null,
                "ariaLabel": null,
                "sunday": "",
                "friday": "",
                "monday": "",
                "wednesday": "",
                "thursday": "",
                "saturday": "",
                "tuesday": ""
            },
            {
                "type": "undefined",
                "showDepartmentDetails": true,
                "showCustomCTA": false,
                "phone": "",
                "fax": "",
                "email": "",
                "latest_attachments": null,
                "tollFreePhone": null,
                "licenseNumber": null,
                "manager": {
                    "name": null,
                    "photo": null,
                    "proprietor": {
                        "name": null,
                        "contact": {
                            "phone": null,
                            "vp": null
                        },
                        "address": {
                            "address1": null,
                            "address2": null,
                            "intersection": null,
                            "street": null,
                            "city": null,
                            "province": null,
                            "postalCode": null,
                            "phone": null
                        }
                    }
                },
                "is24h": true,
                "hours": {
                    "sunday": "",
                    "monday": "",
                    "tuesday": "",
                    "wednesday": "",
                    "thursday": "",
                    "friday": "",
                    "saturday": "",
                    "id": null,
                    "day": null,
                    "hours": null,
                    "is24Hours": null,
                    "beginingTime": 0,
                    "endingTime": 0,
                    "closed": false,
                    "openedAllday": false
                },
                "attachments": null,
                "exceptionHoursList": null,
                "exceptionHours": null,
                "description": null,
                "certificate": null,
                "ctaText": null,
                "ctaURL": null,
                "ctaTarget": null,
                "ariaLabel": null,
                "sunday": "",
                "friday": "",
                "monday": "",
                "wednesday": "",
                "thursday": "",
                "saturday": "",
                "tuesday": ""
            }
        ],
        "services": null,
        "storeFeatures": null,
        "featuredImage": "",
        "attachments": null,
        "nearbyStores": null,
        "bannerCode": [
            "Sobeys"
        ],
        "flyerOverwriteURL": null,
        "urbanFresh": "false",
        "offeredServices": null,
        "deliveryHours": {
            "THURSDAY": "8:00 am to 8:00 pm",
            "MONDAY": "8:00 am to 8:00 pm",
            "SUNDAY": "9:00 am to 8:00 pm",
            "TUESDAY": "8:00 am to 8:00 pm",
            "SATURDAY": "8:00 am to 8:00 pm",
            "FRIDAY": "8:00 am to 8:00 pm",
            "WEDNESDAY": "8:00 am to 8:00 pm"
        },
        "pickupHours": {
            "THURSDAY": "8:00 am to 8:00 pm",
            "MONDAY": "8:00 am to 8:00 pm",
            "SUNDAY": "9:00 am to 8:00 pm",
            "TUESDAY": "8:00 am to 8:00 pm",
            "SATURDAY": "8:00 am to 8:00 pm",
            "FRIDAY": "8:00 am to 8:00 pm",
            "WEDNESDAY": "8:00 am to 8:00 pm"
        },
        "categories": {
            "primaryCategory": "",
            "secondaryCategories": []
        },
        "business": {
            "localWebpage": "",
            "website": "",
            "description": "",
            "shortDescription": "",
            "businessEmailAddress": ""
        },
        "keywords": null,
        "products": null,
        "imageFormat": null,
        "socialMediaUrl": {
            "facebook": "",
            "twitter": "",
            "linkedIn": "",
            "instagram": "",
            "pinterest": "",
            "youtube": ""
        },
        "appointmentURL": "",
        "googleBusinessDescription": "",
        "specialHours": [
            {
                "name": "New Years Day",
                "event": "New Years Day",
                "date": "2025-01-01T00:00:00.000Z",
                "holidayName": "New Years Day",
                "holidayDate": null,
                "isRecurring": false,
                "isClosed": false,
                "openTime": "2025-01-01T00:00:00.000Z",
                "closeTime": "2025-01-01T00:00:00.000Z",
                "hours": "2025-01-01T00:00:00.000Z - 2025-01-01T00:00:00.000Z",
                "closed": false,
                "recurring": false
            },
            {
                "name": "Family Day",
                "event": "Family Day",
                "date": "2025-02-17T00:00:00.000Z",
                "holidayName": "Family Day",
                "holidayDate": null,
                "isRecurring": false,
                "isClosed": false,
                "openTime": "2025-02-17T00:00:00.000Z",
                "closeTime": "2025-02-17T00:00:00.000Z",
                "hours": "2025-02-17T00:00:00.000Z - 2025-02-17T00:00:00.000Z",
                "closed": false,
                "recurring": false
            },
            {
                "name": "Good Friday",
                "event": "Good Friday",
                "date": "2025-03-18T00:00:00.000Z",
                "holidayName": "Good Friday",
                "holidayDate": null,
                "isRecurring": false,
                "isClosed": false,
                "openTime": "2025-03-18T00:00:00.000Z",
                "closeTime": "2025-03-18T00:00:00.000Z",
                "hours": "2025-03-18T00:00:00.000Z - 2025-03-18T00:00:00.000Z",
                "closed": false,
                "recurring": false
            }
        ],
        "storeType": [
            "Sobeys"
        ],
        "metaDescription": "Find fresh produce, bakery delights, and unbeatable deals at Sobeys Stellarton, your trusted grocery store in the heart of the community.",
        "objectID": "100",
        "_highlightResult": {
            "locationName": {
                "value": "Sobeys Stellarton",
                "matchLevel": "none",
                "matchedWords": []
            },
            "address": {
                "address1": {
                    "value": "293 Foord Street",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                "city": {
                    "value": "Stellarton",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                "province": {
                    "value": "NS",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                "postalCode": {
                    "value": "B0K1S0",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            "storeNumber": {
                "value": "0100",
                "matchLevel": "none",
                "matchedWords": []
            },
            "departments": [
                {
                    "type": {
                        "value": "undefined",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "type": {
                        "value": "undefined",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "type": {
                        "value": "undefined",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "type": {
                        "value": "undefined",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "type": {
                        "value": "undefined",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "type": {
                        "value": "undefined",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "type": {
                        "value": "undefined",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                }
            ],
            "urbanFresh": {
                "value": "false",
                "matchLevel": "none",
                "matchedWords": []
            }
        }
    }
}


export const MockRecipeList = [
    {
        "title": "Fried Chicken and Bannock Waffles",
        "pageSlug": "fried-chicken-bannock-waffles",
        "description": "",
        "bannerCode": [
            "Sobeys"
        ],
        "canonicalUrl": "https://www.sobeys.com/recipes/fried-chicken-bannock-waffles/",
        "videoUrl": "",
        "displayOnMobile": false,
        "recipeCategories": [
            "Meal Type",
            "Dish",
            "Seasonal",
            "Quick & Easy Meals",
            "Cuisine"
        ],
        "recipeTags": [
            "Dinner",
            "Family-friendly",
            "Lunch",
            "Pork",
            "Salads",
            "Summer",
            "Under 15 Minutes"
        ],
        "cooking": {
            "skillLevel": "medium",
            "prepTime": 45,
            "marinateTime": null,
            "inactiveTime": null,
            "inactiveTimeLabel": "",
            "inactiveTimeIconUrl": "cook-time-icon",
            "inactiveTime2": null,
            "inactiveTimeLabel2": "",
            "inactiveTimeIcon2Url": "cook-time-icon",
            "totalTime": 0
        },
        "ingredients": [
            {
                "ingredient": "<strong>Bannock:</strong>",
                "quantity": {
                    "value": "",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "all purpose flour",
                "quantity": {
                    "value": "2 cups",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "granulated sugar",
                "quantity": {
                    "value": "1⁄4 cup",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "baking powder",
                "quantity": {
                    "value": "1 Tbsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "salt",
                "quantity": {
                    "value": "1⁄2 tsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "pinch instant yeast instant yeast",
                "quantity": {
                    "value": "",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "milk, warm",
                "quantity": {
                    "value": "2⁄3 cup",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "unsalted butter, melted",
                "quantity": {
                    "value": "1⁄2 cup",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "egg",
                "quantity": {
                    "value": "1",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "<strong>Fried chicken:</strong>",
                "quantity": {
                    "value": "",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "all purpose flour",
                "quantity": {
                    "value": "1⁄2 cup",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "cornstarch",
                "quantity": {
                    "value": "1⁄2 cup",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "salt",
                "quantity": {
                    "value": "1 tsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "baking powder",
                "quantity": {
                    "value": "1 tsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "freshly ground black pepper",
                "quantity": {
                    "value": "1⁄2 tsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "garlic powder",
                "quantity": {
                    "value": "1⁄2 tsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "onion powder",
                "quantity": {
                    "value": "1⁄2 tsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "paprika",
                "quantity": {
                    "value": "1⁄2 tsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "poultry seasoning",
                "quantity": {
                    "value": "1⁄2 tsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "egg",
                "quantity": {
                    "value": "1",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "water",
                "quantity": {
                    "value": "1 Tbsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "Vegetable oil for frying",
                "quantity": {
                    "value": "",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "boneless chicken breasts, cut into 2 equal halves",
                "quantity": {
                    "value": "2",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "Unsalted butter, to serve",
                "quantity": {
                    "value": "",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "Maple syrup, to serve",
                "quantity": {
                    "value": "",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            }
        ],
        "servings": "4",
        "steps": [
            "<b>Bannock:</b> In a medium bowl, add the flour, sugar, baking powder, salt and yeast and mix to combine. Make a well in the center of the dry ingredients and add the milk, butter and egg. Using a fork, begin mixing from the center out until and shaggy dough is formed and there are no dry spots of flour",
            "Meanwhile, heat a waffle iron to medium heat",
            "Divide the dough into four equal pieces and roughly shape them into circles about 4” in diameter. Transfer a dough ball to the waffle iron. Cook until the waffle is golden brown, about 3 minutes.",
            "Transfer to a baking sheet and continue cooking the remaining waffles. Set aside. You can keep them warm in a low oven",
            "<b>Fried Chicken:</b> In a medium bowl, combine the flour, cornstarch, salt, baking powder, pepper, garlic powder, onion powder, paprika and poultry seasoning. Set aside",
            "In a small bowl, whisk together the egg and water until well combined. Set aside",
            "In a tall-sided frying pan or skillet, heat 1” vegetable oil to 350ºF",
            "Dredge the chicken pieces in the flour mixture, shaking to remove any excess.",
            "Dip each piece in the egg mixture and then back into the dry mixture to coat completely",
            "Fry the chicken until all sides are golden brown, turning as needed, and the internal temperature reaches 165ºF on a meat thermometer, about 8-10 minutes. You may need to fry the chicken in batches depending on the size of your pan",
            "Transfer the chicken to a baking sheet and set aside",
            "To serve, place the waffles on plates, top with a pat of butter, a piece of fried chicken and drizzle with maple syrup. Serve immediately."
        ],
        "tips": [],
        "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/06/fried-chicken-bannock-waffles.jpg",
        "metaTitle": "Fried Chicken and Bannock Waffles",
        "metaDescription": "A classic with a Canadian twist, this fried chicken and waffles recipe is made from bannock. Try perfectly fried crispy chicken on top of a bannock waffle.",
        "metaKeywords": "",
        "additionalKeywords": "",
        "createdAt": 1750425980,
        "updatedAt": 1750483109,
        "featured": false,
        "objectID": "123859",
        "_highlightResult": {
            "title": {
                "value": "Fried Chicken and Bannock Waffles",
                "matchLevel": "none",
                "matchedWords": []
            },
            "description": {
                "value": "",
                "matchLevel": "none",
                "matchedWords": []
            },
            "recipeCategories": [
                {
                    "value": "Meal Type",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "<em>D</em>ish",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "Seasonal",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Quick & Easy Meals",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Cuisine",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            ],
            "recipeTags": [
                {
                    "value": "<em>D</em>inner",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "Family-friendly",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Lunch",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Pork",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Salads",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Summer",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Under 15 Minutes",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            ],
            "cooking": {
                "skillLevel": {
                    "value": "medium",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                "prepTime": {
                    "value": "45.0",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            "ingredients": [
                {
                    "ingredient": {
                        "value": "<strong>Bannock:</strong>",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "all purpose flour",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "granulated sugar",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "baking powder",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "salt",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "pinch instant yeast instant yeast",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "milk, warm",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "unsalted butter, melted",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "egg",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "<strong>Fried chicken:</strong>",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "all purpose flour",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "cornstarch",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "salt",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "baking powder",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "freshly ground black pepper",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "garlic powder",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "onion powder",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "paprika",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "poultry seasoning",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "egg",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "water",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "Vegetable oil for frying",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "boneless chicken breasts, cut into 2 equal halves",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "Unsalted butter, to serve",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "Maple syrup, to serve",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                }
            ],
            "steps": [
                {
                    "value": "<b>Bannock:</b> In a medium bowl, add the flour, sugar, baking powder, salt and yeast and mix to combine. Make a well in the center of the <em>d</em>ry ingredients and add the milk, butter and egg. Using a fork, begin mixing from the center out until and shaggy <em>d</em>ough is formed and there are no <em>d</em>ry spots of flour",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "Meanwhile, heat a waffle iron to medium heat",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "<em>D</em>ivide the <em>d</em>ough into four equal pieces and roughly shape them into circles about 4” in <em>d</em>iameter. Transfer a <em>d</em>ough ball to the waffle iron. Cook until the waffle is golden brown, about 3 minutes.",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "Transfer to a baking sheet and continue cooking the remaining waffles. Set aside. You can keep them warm in a low oven",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "<b>Fried Chicken:</b> In a medium bowl, combine the flour, cornstarch, salt, baking powder, pepper, garlic powder, onion powder, paprika and poultry seasoning. Set aside",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "In a small bowl, whisk together the egg and water until well combined. Set aside",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "In a tall-sided frying pan or skillet, heat 1” vegetable oil to 350ºF",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "<em>D</em>redge the chicken pieces in the flour mixture, shaking to remove any excess.",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "<em>D</em>ip each piece in the egg mixture and then back into the <em>d</em>ry mixture to coat completely",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "Fry the chicken until all sides are golden brown, turning as needed, and the internal temperature reaches 165ºF on a meat thermometer, about 8-10 minutes. You may need to fry the chicken in batches <em>d</em>epending on the size of your pan",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "Transfer the chicken to a baking sheet and set aside",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "To serve, place the waffles on plates, top with a pat of butter, a piece of fried chicken and <em>d</em>rizzle with maple syrup. Serve immediately.",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                }
            ]
        }
    },
    {
        "title": "Lobster Rolls with Donair Sauce",
        "pageSlug": "lobster-rolls-donair-sauce",
        "description": "",
        "bannerCode": [
            "Sobeys"
        ],
        "canonicalUrl": "https://www.sobeys.com/recipes/lobster-rolls-donair-sauce/",
        "videoUrl": "",
        "displayOnMobile": false,
        "recipeCategories": [
            "Drinks",
            "Seasonal",
            "Quick & Easy Meals"
        ],
        "recipeTags": [
            "cocktails",
            "Summer",
            "Under 15 Minutes"
        ],
        "cooking": {
            "skillLevel": "easy",
            "prepTime": 10,
            "marinateTime": null,
            "inactiveTime": null,
            "inactiveTimeLabel": "",
            "inactiveTimeIconUrl": "cook-time-icon",
            "inactiveTime2": null,
            "inactiveTimeLabel2": "",
            "inactiveTimeIcon2Url": "cook-time-icon",
            "totalTime": 1
        },
        "ingredients": [
            {
                "ingredient": "sweetened condensed milk",
                "quantity": {
                    "value": "1 can",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "white vinegar",
                "quantity": {
                    "value": "1⁄3 cup",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "garlic powder",
                "quantity": {
                    "value": "1 tsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "pinch salt",
                "quantity": {
                    "value": "",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "unsalted butter",
                "quantity": {
                    "value": "2 tbsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "top-split hot dog buns",
                "quantity": {
                    "value": "4",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "lobster, cooked and shelled, meat cut into 1/2” pieces",
                "quantity": {
                    "value": "1",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "small tomato, diced",
                "quantity": {
                    "value": "1",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            },
            {
                "ingredient": "diced white onion",
                "quantity": {
                    "value": "2 tbsp",
                    "metric": "",
                    "imperial": ""
                },
                "unit": {
                    "value": null,
                    "metric": "",
                    "imperial": ""
                }
            }
        ],
        "servings": "4",
        "steps": [
            "In a small bowl, combine the condensed milk, vinegar, garlic and salt and mix until combined. Set aside.",
            "In a medium frying pan over medium-low heat, melt the butter. Place the hot dog buns on their sides and cook until golden brown, about 2 minutes. ",
            "Flip and brown the other sides, adding more butter if the pan has dried out.",
            "Remove from the heat. Spread a thin layer of sauce inside the buns, add the lobster meat, tomato and onion and drizzle the top with sauce. Serve immediately."
        ],
        "tips": [],
        "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/06/lobster-rolls_with-donair-Sauce.jpg",
        "metaTitle": "Lobster Rolls with Donair Sauce",
        "metaDescription": "Lobster rolls just got some extra flavour with a donair sauce. Made with fresh Atlantic lobster and local produce packed into the classic top-split hot dog buns.",
        "metaKeywords": "",
        "additionalKeywords": "",
        "createdAt": 1750425971,
        "updatedAt": 1750483112,
        "featured": false,
        "objectID": "123879",
        "_highlightResult": {
            "title": {
                "value": "Lobster Rolls with <em>D</em>onair Sauce",
                "matchLevel": "full",
                "fullyHighlighted": false,
                "matchedWords": [
                    "d"
                ]
            },
            "description": {
                "value": "",
                "matchLevel": "none",
                "matchedWords": []
            },
            "recipeCategories": [
                {
                    "value": "<em>D</em>rinks",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "Seasonal",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Quick & Easy Meals",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            ],
            "recipeTags": [
                {
                    "value": "cocktails",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Summer",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "Under 15 Minutes",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            ],
            "cooking": {
                "skillLevel": {
                    "value": "easy",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                "prepTime": {
                    "value": "10.0",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            "ingredients": [
                {
                    "ingredient": {
                        "value": "sweetened condensed milk",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "white vinegar",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "garlic powder",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "pinch salt",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "unsalted butter",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "top-split hot <em>d</em>og buns",
                        "matchLevel": "full",
                        "fullyHighlighted": false,
                        "matchedWords": [
                            "d"
                        ]
                    }
                },
                {
                    "ingredient": {
                        "value": "lobster, cooked and shelled, meat cut into 1/2” pieces",
                        "matchLevel": "none",
                        "matchedWords": []
                    }
                },
                {
                    "ingredient": {
                        "value": "small tomato, <em>d</em>iced",
                        "matchLevel": "full",
                        "fullyHighlighted": false,
                        "matchedWords": [
                            "d"
                        ]
                    }
                },
                {
                    "ingredient": {
                        "value": "<em>d</em>iced white onion",
                        "matchLevel": "full",
                        "fullyHighlighted": false,
                        "matchedWords": [
                            "d"
                        ]
                    }
                }
            ],
            "steps": [
                {
                    "value": "In a small bowl, combine the condensed milk, vinegar, garlic and salt and mix until combined. Set aside.",
                    "matchLevel": "none",
                    "matchedWords": []
                },
                {
                    "value": "In a medium frying pan over medium-low heat, melt the butter. Place the hot <em>d</em>og buns on their sides and cook until golden brown, about 2 minutes. ",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "Flip and brown the other sides, adding more butter if the pan has <em>d</em>ried out.",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                },
                {
                    "value": "Remove from the heat. Spread a thin layer of sauce inside the buns, add the lobster meat, tomato and onion and <em>d</em>rizzle the top with sauce. Serve immediately.",
                    "matchLevel": "full",
                    "fullyHighlighted": false,
                    "matchedWords": [
                        "d"
                    ]
                }
            ]
        }
    }
]




export const MockRecipeData= {
    "title": "Mini Granola Frozen Yogurt Tarts",
    "pageSlug": "nestle-iogo-frozen-yogurt-granola-tarts",
    "description": "",
    "bannerCode": [
        "Sobeys"
    ],
    "canonicalUrl": "/recipes/nestle-iogo-frozen-yogurt-granola-tarts",
    "videoUrl": "",
    "displayOnMobile": false,
    "recipeCategories": [],
    "recipeTags": [],
    "cooking": {
        "skillLevel": "very easy",
        "prepTime": 25,
        "marinateTime": null,
        "inactiveTime": null,
        "inactiveTimeLabel": "",
        "inactiveTimeIconUrl": "cook-time-icon",
        "inactiveTime2": null,
        "inactiveTimeLabel2": "",
        "inactiveTimeIcon2Url": "cook-time-icon",
        "totalTime": 85
    },
    "ingredients": [
        {
            "ingredient": "iÖGO Frozen Yogurt Blueberry Swirl Tub",
            "quantity": {
                "value": "1 cup",
                "metric": "250 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "chopped walnuts ",
            "quantity": {
                "value": "1⁄3 cup",
                "metric": "75 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "packed pitted dates",
            "quantity": {
                "value": "1⁄4 cup",
                "metric": "60 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "coconut oil, melted",
            "quantity": {
                "value": "1 tbsp",
                "metric": "15 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "liquid honey",
            "quantity": {
                "value": "1 tbsp",
                "metric": "15 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "large-flake (old-fashioned) rolled oats",
            "quantity": {
                "value": "1⁄2 cup",
                "metric": "125 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "strawberries, halved",
            "quantity": {
                "value": "4",
                "metric": "",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "blueberries",
            "quantity": {
                "value": "12",
                "metric": "",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "green grapes, halved",
            "quantity": {
                "value": "4",
                "metric": "",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "blackberries",
            "quantity": {
                "value": "4",
                "metric": "",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        }
    ],
    "servings": "4",
    "steps": [
        "In food processor, blend walnuts, dates, coconut oil and honey until nuts are finely ground and mixture comes together. Add rolled oats; pulse until combined. ",
        "Divide mixture evenly among 4 lightly greased standard-size muffin cups. Press mixture evenly into bottom and up sides of each cup. Freeze for 1 to 2 hours or until firm and completely frozen.",
        "To serve, remove tart crusts from muffin cups. Fill each with 1/4 cup (60 mL) frozen yogurt. Top with strawberries, blueberries, grapes and blackberries. "
    ],
    "tips": [
        "Alternatively, press crust mixture into 3-inch (7.5 cm) tart pans with removable bottoms. ",
        "Substitute fruit as desired with seasonable options. Try chopped peaches, cherries, plums and raspberries.",
        "Substitute walnuts with pecans, hazelnuts or almonds if preferred."
    ],
    "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/06/mini-granola_frozen-yogurt__tarts.jpg",
    "metaTitle": "Mini Granola Frozen Yogurt Tarts",
    "metaDescription": "Make iÖGO Blueberry Swirl Mini Granola Frozen Yogurt Tarts for a delicious, wholesome treat. Get the recipe.",
    "metaKeywords": "",
    "additionalKeywords": "",
    "createdAt": 1749030694,
    "updatedAt": 1749030694,
    "featured": false,
    "objectID": "123679",
    "_highlightResult": {
        "title": {
            "value": "Mini Granola Frozen Yogurt Tarts",
            "matchLevel": "none",
            "matchedWords": []
        },
        "description": {
            "value": "",
            "matchLevel": "none",
            "matchedWords": []
        },
        "cooking": {
            "skillLevel": {
                "value": "very easy",
                "matchLevel": "none",
                "matchedWords": []
            },
            "prepTime": {
                "value": "25.0",
                "matchLevel": "none",
                "matchedWords": []
            }
        },
        "ingredients": [
            {
                "ingredient": {
                    "value": "iÖGO Frozen Yogurt Blueberry Swirl Tub",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "chopped walnuts ",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "packed pitted dates",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "coconut oil, melted",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "liquid honey",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "large-flake (old-fashioned) rolled oats",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "strawberries, halved",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "blueberries",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "green grapes, halved",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "blackberries",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            }
        ],
        "steps": [
            {
                "value": "In food processor, blend walnuts, dates, coconut oil and honey until nuts are finely ground and mixture comes together. Add rolled oats; pulse until combined. ",
                "matchLevel": "none",
                "matchedWords": []
            },
            {
                "value": "Divide mixture evenly among 4 lightly greased standard-size muffin cups. Press mixture evenly into bottom and up sides of each cup. Freeze for 1 to 2 hours or until firm and completely frozen.",
                "matchLevel": "none",
                "matchedWords": []
            },
            {
                "value": "To serve, remove tart crusts from muffin cups. Fill each with 1/4 cup (60 mL) frozen yogurt. Top with strawberries, blueberries, grapes and blackberries. ",
                "matchLevel": "none",
                "matchedWords": []
            }
        ]
    }
}

export const MockFavRecipeList = {
    "title": "Mini Granola Frozen Yogurt Tarts",
    "pageSlug": "nestle-iogo-frozen-yogurt-granola-tarts",
    "description": "",
    "bannerCode": [
        "Sobeys"
    ],
    "canonicalUrl": "/recipes/nestle-iogo-frozen-yogurt-granola-tarts",
    "videoUrl": "",
    "displayOnMobile": false,
    "recipeCategories": [],
    "recipeTags": [],
    "cooking": {
        "skillLevel": "very easy",
        "prepTime": 25,
        "marinateTime": null,
        "inactiveTime": null,
        "inactiveTimeLabel": "",
        "inactiveTimeIconUrl": "cook-time-icon",
        "inactiveTime2": null,
        "inactiveTimeLabel2": "",
        "inactiveTimeIcon2Url": "cook-time-icon",
        "totalTime": 85
    },
    "ingredients": [
        {
            "ingredient": "iÖGO Frozen Yogurt Blueberry Swirl Tub",
            "quantity": {
                "value": "1 cup",
                "metric": "250 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "chopped walnuts ",
            "quantity": {
                "value": "1⁄3 cup",
                "metric": "75 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "packed pitted dates",
            "quantity": {
                "value": "1⁄4 cup",
                "metric": "60 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "coconut oil, melted",
            "quantity": {
                "value": "1 tbsp",
                "metric": "15 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "liquid honey",
            "quantity": {
                "value": "1 tbsp",
                "metric": "15 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "large-flake (old-fashioned) rolled oats",
            "quantity": {
                "value": "1⁄2 cup",
                "metric": "125 mL",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "strawberries, halved",
            "quantity": {
                "value": "4",
                "metric": "",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "blueberries",
            "quantity": {
                "value": "12",
                "metric": "",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "green grapes, halved",
            "quantity": {
                "value": "4",
                "metric": "",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        },
        {
            "ingredient": "blackberries",
            "quantity": {
                "value": "4",
                "metric": "",
                "imperial": ""
            },
            "unit": {
                "value": null,
                "metric": "",
                "imperial": ""
            }
        }
    ],
    "servings": "4",
    "steps": [
        "In food processor, blend walnuts, dates, coconut oil and honey until nuts are finely ground and mixture comes together. Add rolled oats; pulse until combined. ",
        "Divide mixture evenly among 4 lightly greased standard-size muffin cups. Press mixture evenly into bottom and up sides of each cup. Freeze for 1 to 2 hours or until firm and completely frozen.",
        "To serve, remove tart crusts from muffin cups. Fill each with 1/4 cup (60 mL) frozen yogurt. Top with strawberries, blueberries, grapes and blackberries. "
    ],
    "tips": [
        "Alternatively, press crust mixture into 3-inch (7.5 cm) tart pans with removable bottoms. ",
        "Substitute fruit as desired with seasonable options. Try chopped peaches, cherries, plums and raspberries.",
        "Substitute walnuts with pecans, hazelnuts or almonds if preferred."
    ],
    "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/06/mini-granola_frozen-yogurt__tarts.jpg",
    "metaTitle": "Mini Granola Frozen Yogurt Tarts",
    "metaDescription": "Make iÖGO Blueberry Swirl Mini Granola Frozen Yogurt Tarts for a delicious, wholesome treat. Get the recipe.",
    "metaKeywords": "",
    "additionalKeywords": "",
    "createdAt": 1749030694,
    "updatedAt": 1749030694,
    "featured": false,
    "objectID": "123679",
    "_highlightResult": {
        "title": {
            "value": "Mini Granola Frozen Yogurt Tarts",
            "matchLevel": "none",
            "matchedWords": []
        },
        "description": {
            "value": "",
            "matchLevel": "none",
            "matchedWords": []
        },
        "cooking": {
            "skillLevel": {
                "value": "very easy",
                "matchLevel": "none",
                "matchedWords": []
            },
            "prepTime": {
                "value": "25.0",
                "matchLevel": "none",
                "matchedWords": []
            }
        },
        "ingredients": [
            {
                "ingredient": {
                    "value": "iÖGO Frozen Yogurt Blueberry Swirl Tub",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "chopped walnuts ",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "packed pitted dates",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "coconut oil, melted",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "liquid honey",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "large-flake (old-fashioned) rolled oats",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "strawberries, halved",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "blueberries",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "green grapes, halved",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            },
            {
                "ingredient": {
                    "value": "blackberries",
                    "matchLevel": "none",
                    "matchedWords": []
                }
            }
        ],
        "steps": [
            {
                "value": "In food processor, blend walnuts, dates, coconut oil and honey until nuts are finely ground and mixture comes together. Add rolled oats; pulse until combined. ",
                "matchLevel": "none",
                "matchedWords": []
            },
            {
                "value": "Divide mixture evenly among 4 lightly greased standard-size muffin cups. Press mixture evenly into bottom and up sides of each cup. Freeze for 1 to 2 hours or until firm and completely frozen.",
                "matchLevel": "none",
                "matchedWords": []
            },
            {
                "value": "To serve, remove tart crusts from muffin cups. Fill each with 1/4 cup (60 mL) frozen yogurt. Top with strawberries, blueberries, grapes and blackberries. ",
                "matchLevel": "none",
                "matchedWords": []
            }
        ]
    }
}