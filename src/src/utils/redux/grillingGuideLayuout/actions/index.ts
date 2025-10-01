import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import { createAsyncThunk } from "@reduxjs/toolkit";
export const getGrillingGuideLayout = createAsyncThunk(
  "/aem/getGrillingGuideLayout",
  async () => {
    const res = await fetchAemContent(AEM_LAYOUT_PATH.GRILLING_GUIDE);
    return res;
  }
);
