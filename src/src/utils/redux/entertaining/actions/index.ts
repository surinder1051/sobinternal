import { fetchAemContent } from "@/services/aem";
import { createAsyncThunk } from "@reduxjs/toolkit";
export const getEntertainingData = createAsyncThunk(
  "/aem/entertaining/getEntertainingData",
  async () => {
    const res = await fetchAemContent(
      `/content/empire/${process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER}/en/entertaining.model.json`
    );
    return res;
  }
);
