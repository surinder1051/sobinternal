import { encryptObject } from "@/helpers/noncehelper";
import { fetchManagementList } from "@/services/products";
import { fetchSafeJson } from "@/utils/apiResponse";
import { createAsyncThunk } from "@reduxjs/toolkit";

// export const sendEmailAction = createAsyncThunk(
//   "shareList",
//   async (payload: {
//     to: string;
//     subject: string;
//     text?: string;
//     html?: string;
//     attachment?: { filename: string; path: string };
//   }, {rejectWithValue} ) => {
//     const  encrptedPayload ={
//       data: encryptObject(payload)
//     } 
//     // const data = await fetchManagementList( null, encrptedPayload);
//     // // return data;
//     // const safeJson = await fetchSafeJson(data);
//     // if(safeJson.response?.status != 400){
//     //   return safeJson.response;
//     // }else {
//     //   return rejectWithValue(
//     //     safeJson.response?.details?.details ? safeJson.response?.details?.details : safeJson.response?.details
//     //   );
//     // }
//   }
// );

//commenting for future use
