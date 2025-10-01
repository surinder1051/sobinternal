import { fetchAemContentPlp } from "@/services/aem";
import { createAsyncThunk } from "@reduxjs/toolkit";
export const getAemData = createAsyncThunk(
  "/aem/product/getAemData",
  async () => {
    const res = await fetchAemContentPlp();
    return res;
  }
);
