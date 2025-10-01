export interface Product {
  _highlightResult: HighlightResult;
  activePromotion: boolean;
  allergens: Allergens;
  articleNumber: string;
  brand: string;
  categories: string[];
  channel: string;
  countryOfOrigin: string;
  createdAt: number;
  description: string;
  discount: number;
  durableLifeCustomerShelfLife: number;
  flyer?: FlyerProduct;
  gtin: string;
  hierarchicalCategories: HierarchicalCategories;
  images: any[];
  inStock: boolean;
  inventoryLevel: number;
  isMassOffers: boolean;
  isVisible: boolean;
  itemPackCount: number;
  keywords: any[];
  linkeditem: boolean;
  milkFatContentPercentageConcat: string;
  milkFatContentRoundedOffPercentage: number;
  moistureContentPercentageConcat: string;
  moistureContentRoundedOffPercentage: number;
  monounsaturatedPublishNutritional: string;
  name: string;
  nutritionalInformation: NutritionalInformation;
  objectID: string;
  pageSlug: string;
  price: number;
  priceQuantity: string;
  promotions?: ProductPromotions;
  scaleLabelFixedWeight: number;
  scaleLabelFixedWeightConcat: string;
  scaleLabelFixedWeightUOM: string;
  scenePlusPoints: number;
  seasonedRequired: boolean;
  storageInstructions: string;
  storeId: string;
  uom: string;
  upc: string;
  updatedAt: number;
  weight: string;
}

export type FlyerProduct = {
  article: string;
  name: string;
  description: string;
  currentPrice: number;
  originalPrice: number;
  salePrice: number;
  store: string;
  startDate: number;
  endDate: number;
};

export type HighlightResult = {
  [key: string]: {
    value: string;
    matchLevel: string;
    fullyHighlighted?: boolean;
    matchedWords: string[];
  };
};
interface ProductPromotions {
  file_timestamp: string;
  storeNumber: string;
  lastModifiedDateTime: string;
  endDate: number;
  promotionComplianceFlag: boolean;
  promotionReward: PromotionReward[];
  promotionNumber: number;
  source: string;
  posType: string;
  salesOrganization: string;
  regionCode: string;
  promotionPlanner: string;
  correlationId: string;
  id: string;
  distributionChannel: string;
  trans_Cd: string;
  promotionCondition: PromotionCondition[];
  promotionDescriptionFrench: string;
  priority: number;
  activeStatusCode: string;
  promotionDescription: string;
  nationalBannerCode: string;
  currencyCode: string;
  startDate: number;
}

interface PromotionCondition {
  value1Value20: Value1Value20[];
  conditionLevel: string;
  fieldsUsed: string;
  conditionNumber: string;
  conditionShortDesc: string;
  items: MappedItem[];
  conditionType: string;
}

interface PromotionReward {
  rewardShortDesc: string;
  applyTo: number;
  rewardNumber: number;
  membershipLevelText: string;
  rewardTrigger: number;
  rewardTypeCode: number;
  rewardType: number;
  rewardLevel: number;
  items: Item[];
  value1Value20: Value1Value20[];
}

interface MappedItem {
  UniversalProductCode: string;
  ArticleNumber: string;
  BaseUOM: string;
}

interface Value1Value20 {
  value_15?: number;
  value_3?: number;
  value_10?: number;
  value_19?: number;
  value_6?: number;
  value_16?: number;
  value_20?: number;
  value_7?: number;
  value_2?: number;
  value_13?: number;
  value_17?: number;
  value_18?: number;
  value_12?: number;
  value_5?: number;
  value_1?: number;
  value_8?: number;
  value_9?: number;
  value_4?: number;
  value_14?: number;
  value_11?: number;
}

export interface NutritionalInformation {
  sugarRoundedOffValue?: number;
  calciumValuePercentage?: number;
  proteinRoundedOffValue?: number;
  saturatedAndTransFatValuePercentage?: number;
  fatRoundedOffValue?: number;
  vitaminAValuePercentage?: number;
  sobeysMayContain?: number;
  sugarAlcoholRoundedOffValue?: number;
  omega6PublishNutritional?: number;
  ingredients?: string[];
  omega3PublishNutritional?: number;
  caloriesRoundedOffValue?: number;
  saturatedAndTransFatRoundedOffValue?: number;
  servingSize?: string;
  proteinValuePercentage?: number;
  fibreValuePercentage?: number;
  sodiumValuePercentage?: number;
  polyunsaturatedPublishNutritional?: number;
  potassiumValuePercentage?: number;
  potassiumRoundedOffValue?: number;
  carbohydratesRoundedOffValue?: number;
  calciumRoundedOffValue?: number;
  vitaminCValuePercentage?: number;
  fibreRoundedOffValue?: number;
  sugarValuePercentage?: number;
  transFatRoundedOffValue?: number;
  fatValuePercentage?: number;
  ironRoundedOffValue?: number;
  metricServingSizeRoundedOffValue?: number;
  cholesterolRoundedOffValue?: number;
  householdMeasureQuantity?: number;
  saturatedFatRoundedOffValue?: number;
  saturatedFatValuePercentage?: number;
  householdUOM?: string;
  carbohydratesValuePercentage?: number;
  ironValuePercentage?: number;
  sodiumRoundedOffValue?: number;
  cholesterolValuePercentage?: number;
}

interface Allergens {
  alcohol: boolean;
  eggFree: boolean;
  glutenFree: boolean;
  halal: boolean;
  kosher: boolean;
  lactoseFree: boolean;
  milkFree: boolean;
  mustardFree: boolean;
  nutFree: boolean;
  oatFree: boolean;
  organic: boolean;
  peanutFree: boolean;
  sesameFree: boolean;
  shellfishFree: boolean;
  soyaFree: boolean;
  sulphitesFree: boolean;
  tobacco: boolean;
  vegan: boolean;
  vegetarian: boolean;
  wheatFree: boolean;
}

export interface HierarchicalCategories {
  lvl0: string[];
  lvl1: string[];
  lvl2: string[];
}

export interface Slug {
  slug?: string | string[];
}

export interface SelectedBreadcrumbs {
  breadcrumb: string | null;
}

export interface ManageLists {
  id: number;
  name: string;
  description: string;
  image1Url: string;
  image2Url?: string;
}

export interface Item {
  category_id: string;
  created_at: string;
  id: string;
  is_deleted: number;
  is_favourite: number;
  is_shopped: number | null;
  item_id: number;
  meta: string;
  quantity: number;
  type: string;
  updated_at: string;
}

export interface SingleItem {
  id: string;
  user_id: string;
  name: string;
}

export interface SideBarCategoryProps {
  isCatVisible?: boolean;
  closeCat?: () => void;
  isUlVisible?: boolean;
  isSortVisible?: boolean;
  closeUl?: () => void;
  type?: string;
  selectedCategory?: string;
  isSearchPage?:boolean;
  onCategoryChange?: (category: any) => void;
}

export interface Category {
  label: string;
  value: string;
  count: number;
  isRefined: boolean;
  data?: Category[] | null;
}

export interface ProductType {
  name?: string;
  slug?: string;
  price?: {
    list: {
      currency: string;
      value: string;
    };
    saleprice?: {
      currency: string;
      value: string;
    };
  };
  scene_points?: number | null;
  image?: any;
  banner?: string[];
  objectID: string;
  userData?: {
    quantity: number;
    isShopped: boolean;
  };
  isChecked?: boolean;
  isShopped?: boolean;
  articleNumber?: number;
}

export interface SlugType {
  slug: string;
}
