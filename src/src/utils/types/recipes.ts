import { GlobalSearchSectionsType } from "./algolia";
import { ArticleType } from "./article";
import { Product } from "./product";

export interface Cooking {
  skillLevel: string;
  prepTime: string;
  marinateTime: string;
  inactiveTimeLabel: string;
  inactiveTimeIcon: string;
  inactiveTime: string;
  inactiveTimeLabel2: string;
  inactiveTime2: string;
  inactiveTimeIcon2: string;
  totalTime: number;
}

interface NutritionFacts {
  description: string;
  calories: string;
  fat: string;
  saturatedFat: string;
  carbs: string;
  sugar: string;
  protein: string;
  cholesterol: string;
  fiber: string;
  sodium: string;
  potassium: string;
  healthcheck: boolean;
  calcium: string;
  iron: string;
}
export interface Quantity {
  metric: string;
  imperial: string;
  value: string;
}
export interface Ingredient {
  ingredient: string;
  quantity?: Quantity;
  unit?: Unit;
}

export interface Unit {
  metric?: string;
  imperial?: string;
}

export interface RelatedRecipe {
  imageUrl: string;
  title: string;
  rating: string;
  totalTime: string;
  costPerPortion: string;
}

export interface RecipeType {
  objectID: number;
  title?: string;
  pageSlug?: string;
  permalink?: string;
  bannerCode: string[];
  recipeInstructions?: string;
  videoUrl?: string;
  displayOnMobile: boolean;
  isFeatured: boolean;
  recipeCategory: string[];
  description: string;
  servings: number;
  embeddedVideo: string;
  cookingMethod: string;
  cooking?: Cooking;
  nutritionFacts?: NutritionFacts;
  ingredients: Ingredient[];
  steps: string[];
  tips: string[];
  tags: string[];
  featuredImage: string;
  rating: number;
  ratingOutOf: number;
  costPerPortion: string;
  relatedRecipes: RelatedRecipe[];
  attachments: string[];
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  additionalKeywords: string[];
  indexStatus: string;
  followStatus: string;
  __position: number;
  __queryID: number;
  createdAt: number;
  updatedAt: number;
  _highlightResult: HighlightResult;
}

export type HighlightResult = {
  [key: string]: {
    value: string;
    matchLevel: string;
    fullyHighlighted?: boolean;
    matchedWords: string[];
  };
};

// export interface FavouritesRecipeType {
//   recipe_id: string;
//   recipe_image: string;
//   recipe_name: string;
//   serving_nb: string;
//   output_description: string;
//   total_time_min: number;
//   baking_time_min: number;
//   cooking_time_min: number;
//   preparation_time_min: number;
//   refrigerate_time_min: number;
//   marinating_time_min: number;
//   waiting_time_min: number;
//   soaking_time_min: number;
//   cooling_time_min: number;
//   chilling_time_min: number;
//   raising_time_min: number;
//   freezing_time_min: number;
//   preservation_time_min: number;
//   other_time_min: number;
//   recipe_url: string;
//   sg_rank: number;
//   ingredients: FavouritesIngredient[];
//   sg_status: SGStatus;
// }

// export interface FavouritesIngredient {
//   recipe_ingredient_id: string;
//   recipe_ingredient_title: string;
//   product_sku: string;
//   product_rawsku: string;
//   product_id: string;
//   article_name: string;
//   product_image: string;
//   sg_status: SGIngredientStatus;
// }

// export interface SGStatus {
//   is_in_meal_plan: boolean;
//   is_favourite: boolean;
// }

// interface SGIngredientStatus {
//   is_in_flyer: boolean;
//   is_highlighted: boolean;
// }
export interface Filter {
  attribute: string;
  name: string;
}

export interface BreadcrumbData {
  text: string;
  href: string | null;
}

export interface SideBarTemplateProps {
  errMessage?:string;
  filterData: Filter[];
  breadcrumbList: BreadcrumbData[];
  children?: React.ReactNode;
  isCatVisible?: boolean;
  isUlVisible?: boolean;
  isSortVisible?: boolean;
  closeUl: () => void;
  closeSort: () => void;
  closeCat?: () => void;
  heading?: string;
  imageUrl?: string;
  isSearchPage?: boolean;
  type: GlobalSearchSectionsType;
  clearFilterAttributes?: Filter[];
  filters?: string;
  selectedCategory?: string;
  isBrandPage?: string | boolean;
  itemsLoading?: boolean;
  className?: string;
  searchQuery?: string;
  adSlots?: boolean;
  showSideBar?: boolean;
  pagePath?: string;
  setSortOption?: (value: string) => void;
  showPagination?: boolean;
  initialCategory?: string;
  // optionalFilters?:string[]
  displayedOffers?: any;
  preferredResults?: Product[] | RecipeType[] | ArticleType[];
  onCategoryChange?: (category: any) => void;
  productAvailabilityText?: boolean
}

export interface SideBarSortProps {
  isSortVisible?: boolean;
  closeSort?: () => void;
}

export interface SideBarFilterProps {
  isUlVisible?: boolean;
  isSortVisible?: boolean;
  closeUl: () => void;
  clearFilterAttributes?: Filter[];
  filterData?: Filter[];
  type: GlobalSearchSectionsType;
  onFiltersUpdate?: any;
  onClearAllFilters?: any;
  isSearchPage?: boolean;
}

export interface LayerDataType {
  addTolist: Array<{
    event: string;
    recipe_name: string | undefined;
    list_name: string;
    recipe_list_name: string;
    page_title: string;
  }>;
  removeToList: Array<{
    event: string;
    recipe_name: string | undefined;
    list_name: string;
    recipe_list_name: string;
    page_title: string;
  }>;
}

export interface RecipeItem {
  recipe_id: string;
  title: string;
  list_id: any;
}

type Recipe = {
  recipe_id: string;
};

export type RecipeList = {
  id: string | null;
  list_name?: string;
  index?: number;
  recipes?: Recipe[];
};

export interface MealPlanDataItem {
  id: string;
  recipe_id: string;
  meal_type_id: number;
  schedule_date: string;
  banner: string;
  created_at: string;
  updated_at: string;
  title: string;
  image: string;
  ingredients: Ingredient[];
}

interface ErrorMessages {
  INITIAL_SPACE_ERROR: string;
  BEGIN_ERROR_MESSAGE: string;
  END_ERROR_MESSAGE: string;
  LIST_NAME_EMPTY_MESSAGE: string;
  LIST_NAME_MIN_CHARACTERS: string;
  LIST_NAME_MAX_CHARACTERS: string;
  SPECIAL_CHARACTER_NOT_ALLOWED: string;
  RECIPE_LIST_ALREADY_EXIST: string;
  RECIPE_ALREADY_EXIST: string;
  OFFLINE_ERROR: string;
  UNAUTHORIZED: string;
  SERVER_ERROR: string;
  PERSONAL_NOTE_NOT_SAVED: string;
  PERSONAL_NOTE_NOT_DELETED: string;
  PERSONAL_NOTE_TOO_LONG: string;
}

export interface MessagesType {
  LOGIN_MESSAGE: string;
  RECIPE_ADDED_TO_LIST: string;
  RECIPE_REMOVE_TO_LIST: string;
  LIST_NAME_EXIST: string;
  MERGE_SUCCESSFULL: string;
  RECIPE_DELETED: string;
  RECIPE_LIST_DELETED: string;
  RECIPE_LIST_UPDATE: string;
  RECIPE_LIST_CREATE: string;
  FAVOURITE_RECIPE_ADDED: string;
  FAVOURITE_RECIPE_REMOVED: string;
  NO_RECIPE_FOUND: string;
  ADJUST_OPTIONS: string;
  NO_RECIPES_MATCH: string;
  LOGIN_TO_SAVE_RECIPE: string;
  RECIPE_ADDED_WITHOUT_LOGIN: string;
  PERSONAL_NOTE_SAVED: string;
  PERSONAL_NOTE_DELETED: string;
  PERSONAL_NOTE_DELETE_CONFIRM: string;
  ERROR_MESSAGE: ErrorMessages;
}
