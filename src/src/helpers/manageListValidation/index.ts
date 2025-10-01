import { z } from "zod";
const htmlTagPattern = /<[^>]+>/g;

const itemSchema = z.object({
  item_id:  z
  .string()
  .trim()
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }).optional(),
  meta:  z
  .string()
  .trim()
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }).optional(),
  listType: z.string(),
  quantity: z.number().int().min(0,{ message: "Quantity must be number" }), 
  is_favourite: z.number().int().min(0).max(1),
  is_shopped: z.number().int().min(0).max(1),
  userId: z.string().optional(),
})

const RecipeItemSchema = z.object({
  item_id:  z
  .string()
  .trim()
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }).optional(),
  meta:  z
  .string()
  .trim()
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }).optional(),
  listType: z.string(),
  quantity: z.number().int().min(0,{ message: "Quantity must be number" }), 
  is_favourite: z.number().int().min(0).max(1),
  is_shopped: z.number().int().min(0).max(1),
})

const listSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  name: z.string(),
  sorting: z.string(),
  isAuthenticated: z.boolean(),
  items: z.array(itemSchema),
});

const RecipelistSchema = z.object({
  user_id: z.string(),
  name: z.string().optional(),
  sorting: z.string().optional(),
  category_id: z.number().optional(),
  items: z.array(RecipeItemSchema),
});


const moveItemSchema = z.object({
  item_id:  z
  .string()
  .trim()
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }).optional(),
  meta:  z
  .string()
  .trim()
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }).optional(),
  type: z.string(),
  quantity: z.number().int().min(0,{ message: "Quantity must be number" }), 
  is_favourite: z.number().int().min(0).max(1),
  is_shopped: z.number().int().min(0).max(1),
  is_deleted: z.number().int().min(0).max(1),
  category_id: z.string(),
  id: z.string(),
})


const substituteItemSchema = z.object({
  currentProductID:  z
  .string()
  .trim()
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
  substituteProductID: z
  .string()
  .trim()
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
})

export const addListSchema = z.object({
  user_id: z.string().min(1, { message: "User id is required" }),
  name: z
  .string()
  .trim()
  .min(1, { message: "List name is required" })
  .max(50, { message: "List name should not exceed 50 characters" })
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed in the list name",
  }),
  userToken: z
  .string()
  .trim()
  .min(1, { message: "Auth token is required" })
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
});

export const updateListNameSchema = z.object({
    id: z.number().int().positive({ message: "List id must be number" }),
    name: z
    .string()
    .trim()
    .min(1, { message: "List name is required" })
    .max(50, { message: "List name should not exceed 50 characters" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed in the list name",
    }),
    user_id: z
    .string()
    .trim()
    .min(1, { message: "User id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed in the list name",
    }),
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const updateListSortingSchema = z.object({
    id: z.number().int().positive({ message: "List id must be number" }),
    sortingType: z
    .string()
    .trim()
    .min(1, { message: "List sorting type is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const manageListSchema = z.object({
    user_id: z
    .string()
    .trim()
    .min(1, { message: "User id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
    isActive: z.boolean({message: "Active status must be boolean type."}),
    isFavourite: z.boolean({message: "Favourite status must be boolean type."}),
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const duplicateListSchema = z.object({
    id: z.number().int().positive({ message: "List id must be number" }),
    name: z
    .string()
    .trim()
    .min(1, { message: "List name is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed in the list name",
    }),
    user_id: z
    .string()
    .trim()
    .min(1, { message: "User Id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const deleteListSchema = z.object({
    id: z.number().int().positive({ message: "List id must be number" }),
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const favouriteListSchema = z.object({
    item_id: z.string()
    .trim()
    .min(1, { message: "Item id is required" }),
    is_favourite: z.number().int({ message: "Favourite must be number" }),
    user_id: z
    .string()
    .trim()
    .min(1, { message: "User id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const activeListSchema = z.object({
    id: z.number().int().positive({ message: "List id must be number" }),
    user_id: z
    .string()
    .trim()
    .min(1, { message: "User Id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const cartlistSchema = z.object({
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const listDetailSchema = z.object({
    categoryId: z
    .string()
    .trim()
    .min(1, { message: "Category Id is required" }),
    user_id: z
    .string()
    .trim()
    .min(1, { message: "User Id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    })
  });

  
  export const customListUpdateSchema = z.object({
    itemId: z.number().int().positive({ message: "List id must be number" }),
    quantity: z.number().int().min(0,{ message: "Quantity must be number" }),
    itemName: z
    .string()
    .trim()
    .min(1, { message: "User Id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed in the list name",
    }),
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const addAllListSchema = z.object({
    listArray: z.array(listSchema), // listArray is an array of list objects
    user_id:  z
    .string()
    .trim()
    .min(1, { message: "User id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const shoppedListSchema = z.object({
    itemId: z
    .string()
    .trim()
    .min(1, { message: "Item id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
    userToken: z
    .string()
    .trim()
    .min(1, { message: "Auth token is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  });

  export const addToCartSchema = z.object({
    itemId:  z
    .string()
    .trim()
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
  }).optional(),
  listType: z
    .string()
    .trim()
    .min(1, { message: "List type is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
  }),
  quantity: z.number().int().min(0,{ message: "Quantity must be number" }),
  isFavourite: z.number().optional(),
  user_id:  z
    .string()
    .trim()
    .min(1, { message: "User id is required" })
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed",
    }),
  isShopped: z.number().optional(),
  meta:  z
    .string()
    .trim()
    .refine(value => !htmlTagPattern.test(value), {
      message: "HTML tags are not allowed in the list meta",
  }).optional(),
  categoryId: z.number().optional(),
  listName: z
  .string()
  .trim()
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }).optional(),
  userToken: z
  .string()
  .trim()
  .min(1, { message: "Auth token is required" })
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
});

export const addAllRecipeItemsSchema = z.object({
  listArray: z.array(RecipelistSchema), // listArray is an array of list objects
});

export const moveItemstoListSchema = z.object({
  items: z.array(moveItemSchema),
  categoryId: z
  .string()
  .trim()
  .min(1, { message: "Auth token is required" })
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
  user_id: z
  .string()
  .trim()
  .min(1, { message: "Auth token is required" })
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
});


export const substituteListSchema = z.object({
  categoryId: z
  .string()
  .trim()
  .min(1, { message: "Id is required" })
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
  substituteListData: z.array(substituteItemSchema),
  user_id: z
  .string()
  .trim()
  .min(1, { message: "Auth token is required" })
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
});

export const addOrUpdateCartItemSchema = z.object({
  userToken: z.string().min(1),
  items: z.array(
    z.object({
      item_id: z
        .string()
        .trim()
        // .min(1, { message: "Item ID is required" })
        .refine((value) => !htmlTagPattern.test(value), {
          message: "HTML tags are not allowed in item_id",
        })
        .optional(),
      product_type: z
        .string()
        .trim()
        .min(1, { message: "Product type is required" })
        .refine((value) => !htmlTagPattern.test(value), {
          message: "HTML tags are not allowed in product_type",
        }),
      quantity: z
        .number()
        .int()
        .min(0, { message: "Quantity must be a non-negative integer" }),
      meta: z
        .string()
        .trim()
        .refine((value) => !htmlTagPattern.test(value), {
          message: "HTML tags are not allowed in meta",
        })
        .optional()
        .nullable(),
    })
  )
  .min(1, { message: "At least one item is required" }),
});

export const addToFavouriteSchema = z.object({
  item_ids: z.array(
    z.string()
      .trim()
      .min(1, { message: "Item id is required" })
  )
  .min(1, { message: "At least one item id is required" }),
  userToken: z
  .string()
  .trim()
  .min(1, { message: "Auth token is required" })
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
});

export const removeFromFavouriteSchema = z.object({
  item_ids: z.array(
    z.string()
      .trim()
      .min(1, { message: "Item id is required" })
  )
  .min(1, { message: "At least one item id is required" }),
  userToken: z
  .string()
  .trim()
  .min(1, { message: "Auth token is required" })
  .refine(value => !htmlTagPattern.test(value), {
    message: "HTML tags are not allowed",
  }),
});

export const getFavouriteItemsSchema = z.object({
  userToken: z.string().min(1),
});