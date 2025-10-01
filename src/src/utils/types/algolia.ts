import { ArticleType } from "./article";
import { Product } from "./product";
import { RecipeType } from "./recipes";

export interface IRecentSearch {
  id: string;
  label: string;
}

export interface ObjectDetailsType {
  objectID: string;
  indexName: string;
}

export interface SearchOptionsType {
  lat: number;
  lng: number;
  indexName: string;
  query?: string;
  page?: number;
  hitsPerPage?: number;
  userToken?: string;
}

export interface PopularSearchOptionsType {
  indexNames: string[];
  analyticsApiKey: string;
  limit?: number;
  daysFromToday?: number;
  offset?: number;
  direction?: "asc" | "desc";
}

export interface MultiIndexSearchType {
  indexName: string;
  query?: string;
  hitsPerPage?: number;
}

interface SearchParams {
  query?: string;
  filters?: string;
  hitsPerPage?: number;
}

export interface AlgoliaSingleIndexType {
  indexName: string;
  searchParams: SearchParams;
}
export interface ConfigType {
  titleAsc: string;
  titleDesc: string;
  newestDate: string;
  oldestDate: string;
}
export interface AlgoliaConfig {
  appId: string;
  apiKey: string;
  caching: boolean;
  indexNames: {
    recipes: string;
    products: string;
    productQuerySuggestion: string;
    articles: string;
    stores: string;
    recipeSort: ConfigType;
    articleSort: ConfigType;
    productSort: ConfigType;
  };
  analyticsApiKey: string;
}

export interface HighlightedItem {
  count: number; // Numeric value for count
  highlighted: string; // Highlighted string
  isRefined: boolean; // Indicates refinement state
  label: string; // Display label
  value: string; // Associated value
}

export interface PopularSearchItem {
  search: string;
  count: number;
  nbHits: number;
}

export interface GlobalSearchResults {
  products: {
    hits: Product[];
    nbHits: number;
    page: number;
    nbPages: number;
    hitsPerPage: number;
    query: string;
    index: string;
    queryID: string;
    renderingContent?: {
      redirect: {
        url: string;
      };
    };
    userData?: CustomRuleInfo[];
  };
  recipes: {
    hits: RecipeType[];
    nbHits: number;
    page: number;
    nbPages: number;
    hitsPerPage: number;
    query: string;
    index: string;
    queryID: string;
    renderingContent?: {
      redirect: {
        url: string;
      };
    };
    userData?: CustomRuleInfo[];
  };
  articles: {
    hits: ArticleType[];
    nbHits: number;
    page: number;
    nbPages: number;
    hitsPerPage: number;
    query: string;
    index: string;
    queryID: string;
    renderingContent?: {
      redirect: {
        url: string;
      };
    };
    userData?: CustomRuleInfo[];
  };
  querySuggestion?: {
    hits: QuerySuggestionType[];
    nbHits: number;
    page: number;
    nbPages: number;
    hitsPerPage: number;
    query: string;
    index: string;
    queryID: string;
  };
}

type QuerySuggestionType = {
  objectID: string;
  query: string;
  popularity: number;
};

export type GlobalSearchSectionsType = "products" | "recipes" | "articles";

export type TAnalyticsFilterEvent = {
  kind: GlobalSearchSectionsType;
  index: string;
  filters: string[];
  userToken?: string;
};

export type CustomRuleInfo = {
  cardImage: string;
  cardTitle: string;
  redirectURL: string;
  cardCTAText: string;
  bannerCode: string[];
};
