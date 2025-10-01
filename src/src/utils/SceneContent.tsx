"use server";

import { callAdobeAuthAction } from "./adobeAuth";
import { MOBILE_LIST } from "./constant";
const apiUrl =
  process.env.NEXT_PUBLIC_AEM_PATH_URL +
  (process.env.NEXT_PUBLIC_AEM_SCENE_CONTENT_URL || "");
const authEnable = process.env.ADOBE_IO_AUTH_ENABLE === "true" ? true : false;
const REVALIDATE_TIME = Number(process.env.NEXT_PUBLIC_REVALIDATE_TIME) || 172800;
export async function fetchSceneContent() {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(authEnable && { Authorization: `Bearer ${token}` }),
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Server Action Error:", error);
    return null;
  }
}
const apiUrlheader =
  process.env.NEXT_PUBLIC_AEM_PATH_URL +
  (process.env.NEXT_PUBLIC_AEM_MOBILE_LIST_URL ||
    `graphql/execute.json/empire-${(process.env.NEXT_PUBLIC_DEFAULT_BANNER ?? "").toLowerCase()}/mobileLists`);
export async function fetchHeaderContent() {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(apiUrlheader, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(authEnable && { Authorization: `Bearer ${token}` }),
      },
      next: { tags: [MOBILE_LIST], revalidate: REVALIDATE_TIME },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Server Action Error:", error);
    return null;
  }
}
