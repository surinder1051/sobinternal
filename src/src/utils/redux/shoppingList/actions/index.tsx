import { encryptObject } from "@/helpers/noncehelper";
import { appendStoreIdToItems } from "@/helpers/storageHelper";
import { addAllItemToShoppingList, addOrUpdateToCartItem, addToCartItem, deleteCustomShoppingList, fetchManagementList, getAllCartItem, getManagementListItems, moveListItems, substituteItemsList, updateCustomShoppingList, updateShoppingShoppedItem } from "@/services/products";
import { fetchSafeJson } from "@/utils/apiResponse";
import { Meta } from "@/utils/types/manageList";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { SubstituteItem } from "..";

// export const bulkInsertionProductCategories = createAsyncThunk(
//   "inset_allshoppinglist",
//   async (payload: { listArray: [] }, {rejectWithValue}) => {
//     const {userToken, ...rest} = payload;
//     const data = await fetchManagementList(
//       "/productsManagement/bulkInsertion",
//       userToken,
//       encryptObject(payload)
//     );
//     // return data;
//     if(data?.status != 400){
//       return data;
//     }else {
//       return rejectWithValue(
//         data?.details?.details
//       );
//     }
//   }
// );

export const getListItemsAction = createAsyncThunk(
  "api/productsManagement/getListData",
  async (payload: {categoryId: string, userToken: string, storeId: string }, {rejectWithValue}) => {
    const data = await getManagementListItems(
      encryptObject(payload)
    );
    const safeJson = await fetchSafeJson(data);
    if(safeJson.response?.status != 400){
    const modifiedJsonData = {
      data : {
        ...safeJson.response?.data,
        items: await appendStoreIdToItems(safeJson.response?.data?.items, payload.storeId ),
      }
    };
    if(modifiedJsonData){
      return modifiedJsonData;
    }
    }else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }
  }
);

export const addListItemsToCart = createAsyncThunk(
  "add_list_to_cart",
  async (payload: {
    categoryId?: number;
    meta?: string;
    itemId: string | number;
    quantity: number;
    listType: string;
    isFavourite: number;
    isShopped?: number;
    userToken: string;
    storeId?: string;
  }, {rejectWithValue}) => {
    // const reqPayload = encrypt(payload);
    const {userToken, ...rest} = payload;
    const data = await addToCartItem(
      encryptObject(payload)

    );
   

    const safeJson = await fetchSafeJson(data);
    if(safeJson.response?.status != 400){
      if(safeJson?.response?.resultData){
        safeJson.response.resultData.item_id += `_${payload.storeId}`
      }
      return safeJson.response;
    }else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }
  }
);

export const updateCustomList = createAsyncThunk(
  "get_shoppinglist",
  async (payload: {
      userToken: string;
      items: {
        item_id: string | number | undefined;
        product_type: string;
        quantity: number;
        meta?: Meta | string;
      }[];
  }, {rejectWithValue}) => {
    const {userToken, ...rest} = payload;
    const data = await updateCustomShoppingList(
      encryptObject(payload),
    );
  
    const safeJson = await fetchSafeJson(data);
    if(safeJson.response?.status != 400){
      return safeJson.response;
    }else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }
  }
);

export const deleteCustomList = createAsyncThunk(
  "delete_shopping_list",
  async (payload: { id: number, userToken: string }, {rejectWithValue}) => {
    const {userToken, ...rest} = payload;
    const data = await deleteCustomShoppingList(
      encryptObject(payload),
    );
    const safeJson = await fetchSafeJson(data);
    if(safeJson.response?.status != 400){
      return safeJson.response;
    }else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }

  }
);

export const addItemToCustomList = createAsyncThunk(
  "add_item_to_custom_list",
  async (payload: {
    list_id?: number;
    items: {
      type: string,
      quantity: number,
      meta: string
    }[],
    userToken: string;
  }, { rejectWithValue }) => {
    // const reqPayload = encrypt(payload);
    const { userToken, ...rest } = payload;
    const data = await addToCartItem(
      encryptObject(payload)
    );
    const safeJson = await fetchSafeJson(data);
    if (safeJson.response?.status != 400) {
      if (safeJson?.response?.resultData) {
        safeJson.response.resultData.item_id += `_${payload.list_id}`
      }
      return safeJson.response;
    } else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }
  }
);

export const addAllCustomList = createAsyncThunk(
  "add_all_shopping_list",
  async (payload: { listArray: Array<any> , userToken: string}, {rejectWithValue}) => {
    const {userToken, ...rest} = payload;
    const data = await addAllItemToShoppingList(
      encryptObject(payload),
    );
    
    const safeJson = await fetchSafeJson(data);
    if(safeJson.response?.status != 400){
      return safeJson.response;
    }else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }
  }
);

export const updateShoppedItem = createAsyncThunk(
  "update_shooped_item",
  async (payload: { itemId: string, userToken: string }, {rejectWithValue}) => {
    const {userToken, ...rest} = payload;
    const data = await updateShoppingShoppedItem(
      encryptObject(payload),

    );
    const safeJson = await fetchSafeJson(data);
    if(safeJson.response?.status != 400){
      return safeJson.response;
    }else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }
  }
);


export const substituteShopItem = createAsyncThunk(
  "substitute_items",
  async (payload: { userToken:string, categoryId:string,  substituteListData: SubstituteItem[];}, {rejectWithValue}) => {
    const data = await substituteItemsList(
      encryptObject(payload),

    );
    const safeJson = await fetchSafeJson(data);
    if(safeJson.response?.status != 400){
      return safeJson.response;
    }else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }
  }
);

export const moveShopListItems = createAsyncThunk(
  "move_items",
  async (payload: { userToken:string, categoryId:string, items:any}, {rejectWithValue}) => {

    console.log("Testing11",payload)
    const data = await moveListItems(
      encryptObject(payload),

    );
    const safeJson = await fetchSafeJson(data);
    if(safeJson.response?.status != 400){
      return safeJson.response;
    }else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }
  }
);

export const addOrUpdateListItemsToCart = createAsyncThunk(
  "add_or_update_list_to_cart",
  async (
    payload: {
      userToken: string;
      items: {
        item_id: string | number;
        id?: number;
        product_type: string;
        quantity: number;
        meta?: string;
      }[];
      storeId: string;

    },
    { rejectWithValue }
  ) => {
    try {
      const { userToken, items } = payload;

      const data = await addOrUpdateToCartItem(
        encryptObject(payload) // encrypt whole payload
      );

      const safeJson = await fetchSafeJson(data);
      if (safeJson.response?.status !== 400 ) {

       
      //   // If you still need to append storeId to item_ids for resultData
        // if (safeJson?.response) {
          if (Array.isArray(safeJson.response?.data)) {
            safeJson.response = {
              ...safeJson.response,
              data: safeJson.response?.data?.map((item: any) => ({
                ...item,
                item_id:
                  item.product_type != "Custom"
                    ? `${item.item_id}_${payload.storeId}`
                    : item.item_id,
              })),
            };


          }
        // }

        return safeJson.response;
      } else {
        return rejectWithValue(
          safeJson.response?.details?.details ??
            safeJson.response?.details
        );
      }
    } catch (err: any) {
      return rejectWithValue(err.message || "Something went wrong");
    }
  }
);



export const getShoppingCartItems = createAsyncThunk(
  "api/productsManagement/getCartData",
  async (payload: { userToken: string, storeId: string }, {rejectWithValue}) => {
    console.log("data-==== payload", payload)
    const data = await getAllCartItem(
      encryptObject(payload)
    );
    console.log("data-==== ress", data)

    const safeJson = await fetchSafeJson(data);
    console.log("data-==== ress safeJson.response", safeJson.response)

    if(safeJson.response?.status != 500){
    const modifiedJsonData = {
      data : {
        ...safeJson.response.data,
        items: await appendStoreIdToItems(safeJson.response.data?.items, payload.storeId ),
      }
    };
    console.log("data-==== ress  modifiedJsonData", modifiedJsonData)

    if(modifiedJsonData){
      return modifiedJsonData;
    }
    }else {
      return rejectWithValue(
        safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
      );
    }
  }
);