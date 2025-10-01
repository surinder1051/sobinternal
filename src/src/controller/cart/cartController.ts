import { request } from '../fetch-utils';

export const getCartItem = async (
  body: any
) => {
  try {
    const response = await request("GET", "/cart", body );
    return response;
  } catch (error: any) {
    console.error("Error in getItem:", error);
    throw new Error(
      error?.response?.message ||
      error?.message ||
      "Something went wrong while Get the cart Item"
    );
  }
};

export const addOrUpdateCartItem = async (body: any) => {
  try {
    const response = await request("POST","/cart", body);
    // if (!response || response.error) {
    //   throw new Error(response?.message || "Failed to add/update cart item");
    // }
    return response;
  } catch (error: any) {
    console.error("Error in addOrUpdateCartItem:", error);
    throw new Error(
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong while updating the cart"
    );
  }
};


// export const updateCartItem = async (
//   itemId: string,
//   updates: {
//     quantity?: number;
//     meta?: any;
//   }
// ) => {
//   return apiClient.put(`cart/items/${itemId}`, updates);
// };

// export const removeFromCart = async (itemId: string) => {
//   return apiClient.delete(`cart/items/${itemId}`);
// };
