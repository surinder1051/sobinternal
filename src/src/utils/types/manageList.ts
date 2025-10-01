import { Product } from "./product";

export type SortedListing = {
  [key: string]: any[];
};
export type Meta = {
  name: string;
}
export type InputData = {
  id?: string | number | undefined;
  name?: string | undefined;
  quantity?: number | undefined;
  is_shopped?: boolean | number;
  meta?: Meta | string;
  itemId?: string | undefined;
  item_id?: string | undefined;

};
export type ShoppingListProduct = {
  id: string;
  name: string;
  quantity: string;
  shopped: boolean | number;
  hierarchicalCategories: {
    lvl0: string[];
  };
};

export type ShoppingListData = {
  custom: ShoppingListProduct[];
  // Add other properties as needed
};
export type ShoppingListItem = {
  quantity: number;
  id?: string | number;
  item_id?: string;
  listType?: string;
  type?: string;
  itemId?: string;
  createdAt?: string;
  product_type?: string;
  meta?: string;


};
export type UserData = {
  is_shopped: number;

};
export type ListProduct = {
  articleId: number;
  userData?: UserData;
};
export type ListItem = {
  item_id: string | number;
  quantity: number;
  is_shopped: number;
  is_favourite: number;
};
export type PriceDetails = {
  list?: {
    value: number | string;
  };
  saleprice?: {
    value: number | string;
  };
};

export type Article = {
  articleId: string | number;
  price?: PriceDetails;
  is_shopped: number | undefined;
};

export type ArticleWithUserData = {
  userData: {
    quantity: number | undefined;
    is_shopped: number | undefined | boolean;
  };
  hierarchicalCategories?: { lvl0: string[], lvl1: string[], lvl2: string[] }; // Add this if needed
  price?: PriceDetails

};
export type ShoppedInterface = {
  [x: string]: any;
  meta: any;
  artical_id: string;
  product_id?: string | number;
  slug: string;
  id: number | string;
  name: string;
  objectId?: string;
  userData?: UserData | undefined;
};

export type CustomListItem = {
  itemId: number | string;
};

export type ProductType = {
  articleId?: string; articleNumber?: string; image?: string, images?: string, storeId: string, objectID?: string
};

export type cartProduct = {
  id: number,
  name: string,
  is_active: number,
  sorting: string,
}

export type SubstituteProductProduct = {
  currentProduct: Product;
  substituteProduct: Product;
}