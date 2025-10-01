import { request } from '../fetch-utils';

export const getFavouriteItems = async (
    body: any
  ) => {
    try {
      const response = await request("GET", "/favourites", body );
      return response;
    } catch (error: any) {
      console.error("Error in getItem:", error);
      throw new Error(
        error?.response?.message ||
        error?.message ||
        "Something went wrong while Get the favourite Item"
      );
    }
  };

  export const addToFavourite = async (body: any) => {
    try {
      const response = await request("POST","/favourites", body);
  
      if (!response || response.error) {
        throw new Error(response?.message || "Failed to favourite item");
      }
      return response;
    } catch (error: any) {
      console.error("Error in favourite item:", error);
      throw new Error(
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong while favourite"
      );
    }
  };

  export const removeFromFavourite = async (body: any) => {
    try {
      const response = await request("DELETE", "/favourites", body);
  
      if (!response || response.error) {
        throw new Error(response?.message || "Failed to favourite item");
      }
      return response;
    } catch (error: any) {
      console.error("Error in favourite item:", error);
      throw new Error(
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong while favourite"
      );
    }
  };