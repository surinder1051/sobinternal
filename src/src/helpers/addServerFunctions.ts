"use server";
import { cookies } from "next/headers";

export async function getStoreFromCookies() {
  const defaultStore = {
    storeId: process.env.NEXT_PUBLIC_DEFAULT_STORE_NUMBER,
    storeRegion: process.env.NEXT_PUBLIC_DEFAULT_STORE_REGION
  }
    const cookieStore = cookies();
    const storeCookie = (await cookieStore).get('storeId');
    if (!storeCookie) 
    {
      return defaultStore;
    }
    const [storeId, storeRegion] = storeCookie.value.split('_');
    return {
      storeId,
      storeRegion,
    };
  }

  export async function truncateDescription(product: { description: string; }) {
    const desc = product?.description || '';
    const targetLen = 155;
    const maxLen = 158;
  
    if (desc.length <= targetLen) {
      // If already short, return exactly as is
      return desc;
    }
    // Take up to maxLen to potentially capture a later '.'
    const truncated = desc.slice(0, maxLen);
  
    // Find the last '.' within this range
    const lastDotIndex = truncated.lastIndexOf('.');
  
    if (lastDotIndex >= targetLen - 1) {
      // If the sentence ends within the 155-158 char range, truncate to that complete sentence
      return truncated.slice(0, lastDotIndex + 1);
    } else {
      // Otherwise, truncate at targetLen and add ellipsis to reach exactly 158 chars
      return desc.slice(0, targetLen)+'.';
    }
  }
