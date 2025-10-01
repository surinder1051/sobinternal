export interface Banner {
  title: string;
  description: string;
  image: string;
  tabletimage: string;
  mobileimage: string;
  linkType: string;
  linktitle: string;
  link: string;
  linktarget: string;
  linkAreaLabel: string;
  themeBgColor: string;
  ":type": string;
}

interface RecipeCategory {
  label: string;
  link: string | null;
  image: string;
  target: string | null;
}

export interface RecipeCategories {
  recipesCategoriesList: RecipeCategory[];
  categoriestitle: string;
  ":type": string;
}

export interface Items {
  banner: Banner;
  container_copy: {
    ":items": {
      recipescategories: RecipeCategories;
    };
  };
}

export interface Root {
  ":items": {
    container: {
      ":items": Items;
    };
  };
}

export interface FaqList {
  description: string;
  image: string | null;
  imagealt: string | null;
  label: string | null;
  link: string | null;
  target: string | null;
}
export interface Faq {
  ":type": string;
  description: string;
  faqlist: [];
  faqtitle: string;
}
export interface IconList {
  label: string;
  description: string;
  link: string | null;
  image: string | null;
  imagealt: string;
  target: string | null;
}
export interface IconCard {
  iconslist: IconList[];
  heading: string;
  description: string;
  bottomheading: string;
  bottomdesc: string;
}
export interface Brochure {
  link: string;
  link2: string;
  layout: string;
  title: string;
  image: string;
  linktitle: string;
  linktitle2: string;
  linkType: string;
  ":type": string;
}
export interface CTA {
  link: string;
  linkTitle: string;
  target: string;
  ariaLabel: string;
}
export interface Card {
  ctaList: CTA[];
  image: string;
  heading: string;
}
export interface Column {
  ":items": Record<string, Card>;
}
export interface GridItems {
  ":items": Record<string, Column>;
}
export interface ContactForm {
  formtitle: string;
  questionlist: Question[];
  fullnameplaceholder: string;
  emailplaceholder: string;
  phoneplaceholder: string;
  provinceplaceholder: string;
  provinceList: string[];
  storeplaceholder: string;
  questionplaceholder: string;
  subjectplaceholder: string;
  messageplaceholder: string;
  send: string;
  ":type": string;
}

export interface Question {
  label: string;
  description: string | null;
  link: string | null;
  linkTitle: string | null;
  fragmentPath: string | null;
  image: string | null;
  imagealt: string | null;
  target: string | null;
}

export interface CustomerCare {
  cclist: ContactInfo[];
  title: string;
  layout: string;
  ":type": string;
}

export interface ContactInfo {
  label: string | null;
  description: string;
  link: string | null;
  linkTitle: string | null;
  fragmentPath: string | null;
  image: string | null;
  imagealt: string | null;
  target: string | null;
}
export interface SliderItem {
  label: string;
  description: string;
  link: string | null;
  linkTitle: string;
  fragmentPath: string | null;
  image: string;
  imagealt: string;
  target: string | null;
}

export interface EntertainingCardSlider {
  slidersList: SliderItem[];
  title: string;
  description: string;
  ":type": string;
}

export interface AemRecipeModelData {
  chooseRecipeList: string;
  chooseNewList: string;
  favoriteToolTip: string;
  cancel: string;
  save: string;
  default: string;
  recipeEmptyListMessage: string;
  myRecipeList: string;
  addToShoppingList: string;
  delete: string;
  saveRecipeList: string;
  searchRecipes: string;
  browseRecipes: string;
  deleteTitle: string;
  sureMessage: string;
  mergeTitle: string;
  closeTitle: string;
  closeMessage: string;
  closeAnyway: string;
  recipeDeleteTitle: string;
  viewFavouriteListTitle: string;
  viewListTitle: string;
  nameRecipeListTitle: string;
  addRecipeTitle: string;
  createNewRecipeListTitle: string;
  placeholderText: string;
  searchRecipesTitle: string;
  addRecipesToList: string;
  loginButton: string;
  myRecipeListTitle: string;
  deleteRecipe: string;
  addToFavourite: string;
  removeFromFavourite: string;
  login: string;
  favourites: string;
  merge: string;
  addIngredientsToList: string;
  loginHeaderTitle: string;
  loginPoints: Array<string>;
  loginBodyTitle: string;
  viewMealPlan: string;
  addToMealPlan: string;
  savingText: string;
  noSearchResult: string;
  loginBannerText: {
    [key: string]: string;
  };
}

export interface AemDetail {
  addToMealPlan: string;
  addToShoppingList: string;
  directions: string;
  imperial: string;
  ingredients: string;
  level: string;
  matric: string;
  measuringUnit: string;
  rating: string;
  saveToMyRecipeList: string;
  serving: string;
  shareToFriends: string;
  totalTime: string;
  trustedImage: string | null;
  recipePromiseImage: any;
  totalTimeImage: any;
  servingImage: any;
  levelImage: any;
  youMayAlsoLike: string;
  personalNote: string;
  enterNotesPlaceholder: string;
  editButton: string;
  deleteButton: string;
  createANoteText: string;
}

interface DisclaimerContent {
  nodeType: string;
  content: {
    nodeType: string;
    value: string;
  }[];
}

interface Disclaimer {
  html: string;
  markdown: string;
  plaintext: string;
  json: DisclaimerContent[];
}

interface ProductItem {
  disclaimer: Disclaimer;
}

interface ProductDetailPageList {
  items: ProductItem[];
}

export interface ProductData {
  productDetailPageList: ProductDetailPageList;
}

export interface AemSearchResults {
  searchResultsMsg: string;
  searchResultsMsgForProfanity: string;
  productsTabTitle: string;
  recipesTabTitle: string;
  articlesTabTitle: string;
  preSearchProductsTitle: string;
  preSearchRecipesTitle: string;
  preSearchArticlesTitle: string;
  noResultsMsg: string;
  noResultsSubMsg: string;
  noResultsProfanityMsg: string;
  noProductResultsMsg: string;
  noProductResultsMsgForProfanity: string;
  noProductResultsSubMsg: string;
  noRecipeResultsMsg: string;
  noRecipeResultsMsgForProfanity: string;
  noRecipeResultsSubMsg: string;
  noArticleResultsMsg: string;
  noArticleResultsMsgForProfanity: string;
  noArticleResultsSubMsg: string;
  productsCarouselTitle?: string;
  productsCarouselCTA?: string;
  articlesCarouselTitle?: string;
  articlesCarouselCTA?: string;
  recipesCarouselTitle?: string;
  recipesCarouselCTA?: string;
  preferenceBasedCarouselTitle?: string;
  noAlcoholRegions?: string[];
}

export interface AemSearchDropDown {
  recentSearchesTitle: string;
  popularSearchesTitle: string;
  suggestedSearchesTitle: string;
  preSearchProductsTitle: string;
  preSearchProductsCTA: string;
  preSearchRecipesTitle: string;
  preSearchRecipesCTA: string;
  preSearchArticlesTitle: string;
  preSearchArticlesCTA: string;
  postSearchProductsTitle: string;
  postSearchProductsCTA: string;
  postSearchRecipesTitle: string;
  postSearchRecipesCTA: string;
  postSearchArticlesTitle: string;
  postSearchArticlesCTA: string;
  noResultsMsg: string;
  noResultsSubMsg: string;
  noResultsProfanityMsg: string;
  productsCarouselTitle: string;
  productsCarouselCTA: string;
  articlesCarouselTitle: string;
  articlesCarouselCTA: string;
  recipesCarouselTitle: string;
  recipesCarouselCTA: string;
  enablePopularSearch: boolean;
  popularSearches: string[];
  startDate: string;
  endDate: string;
  showWeight: boolean;
  hideallpromotions: string[];
  hidePromotions: boolean | null;
  hideFlyers: boolean | null;
  hidePromotionType1: string[] | null;
  hidePromotionType2: string[] | null;
  hidePromotionType3: string[] | null;
  hidePromotionType4: string[] | null;
  hidePromotionType5: string[] | null;
  hidePromotionType6: string[] | null;
  hidePromotionType7: string[] | null;
}

export interface MealPlanPopupDataType {
  printMealPlanHeading: string;
  dateRange: string;
  shareMealPlanHeading: string;
  emailLabel: string;
  emailPlaceholder: string;
  note: string;
  copyMealPlanHeading: string;
  singularMessage: string;
  pluralMessage: string;
  youArePlanningText: string;
  myRecipeListsHeading: string;
  chooseRecipeListDescription: string;
  saveYourMealPlanHeading: string;
  saveYourMealPlanDescription: {
    html: string;
  };
  noSearchResult: any;
  personalNoteHeading: string;
  personalNoteDescription: {
    html: string;
  };
  cancelButton: string;
  printButton: string;
  loadingButton: string;
  sendButton: string;
  sendingButton: string;
  copyButton: string;
  copyingButton: string;
  yesSureButton: string;
  saveButton: string;
  savingButton: string;
  browseRecipesButton: string;
  addFromMyRecipeLists: string;
  backToListButton: string;
  saveChangesButton: string;
  viewRecipeButton: string;
  loginRegisterButton: string;
  closeModalAriaLabel: string;
  goToHomepageAriaLabel: string;
  deleteAriaLabel: string;
  goToRecipeDetailPage: string;
  deleteRecipeAriaLabel: string;
  addRecipeAriaLabel: string;
  searchRecipesListLabel: string;
  closeSearchBarLabel: string;
  recipeFromOurCollectionAltText: string;
  deliciousRecipeAltText: string;
  searchPlaceholder: string;
  logoBlack: {
    _publishUrl: string;
    _dynamicUrl: string;
  };
}
export interface MealPlanDataType {
  heading: string;
  description: {
    plaintext: string;
  };
  youMayAlsoLikeTitle: string;
  noMealsAdded: string;
  daysOfWeek: string[];
  mealCategories: string[];
  shareMealPlan: string;
  copyMealPlan: string;
  print: string;
  share: string;
  deleteRecipes: string;
  deleteRecipe: string;
  addToShoppingList: string;
  addMeal: string;
  recipeFromOurCollectionAltText: string;
  deliciousRecipeAltText: string;
  logInToAddMealsLabel: string;
}

export interface GuidanceContent {
  dashboardGuide?: any[];
  manageListGuide?: any[];
  recipeListGuide?: any[];
  recipeDetailGuide?: any[];
  manageListFilterGuide?: any[];
  mealPlanGuide?: any[];
  flyerGuide?: any[];
  offersGuide?: any[];
  searchGuide?: any[];
  productGuide?: any[];
  recipesGuide?: any[];
  startButtonText?: string;
  skipButtonText?: string;
  prevButtonText?: string;
  nextButtonText?: string;
  closeButtonText?: string;
  isActive?: boolean;
  [key: string]: unknown;
}
