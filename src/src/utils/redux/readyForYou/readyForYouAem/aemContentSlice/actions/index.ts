import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import { createAsyncThunk } from "@reduxjs/toolkit";
export const getReadyForYouLayout = createAsyncThunk(
  "/aem/getReadyForYouLayout",
  async () => {
    const res = await fetchAemContent(AEM_LAYOUT_PATH.READY_FOR_YOU);
    return res;
  }
);
