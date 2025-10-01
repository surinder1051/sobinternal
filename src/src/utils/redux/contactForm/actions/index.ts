import { fetchAemContent } from "@/services/aem";
import { createAsyncThunk } from "@reduxjs/toolkit";
export const getContactFormData = createAsyncThunk(
  "/aem/entertaining/getContactFormData",
  async () => {
    const res = await fetchAemContent(
      `/content/empire/${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/en/entertaining/contact-us.model.json`
    );
    return res;
  }
);
