"use server";

import { callAdobeAuthAction } from "@/utils/adobeAuth";

const apiUrl = `${process.env.NEXT_PUBLIC_AEM_PATH_URL || ""}${process.env.AEM_CONTACT_US_DETAILS_URL}`;
const authEnable = process.env.ADOBE_IO_AUTH_ENABLE === "true";
const REVALIDATE_TIME =
  Number(process.env.NEXT_PUBLIC_REVALIDATE_TIME) || 172800;

export const getContactUsFormAttributes = async () => {
  try {
    const token = await callAdobeAuthAction();
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(authEnable && { Authorization: `Bearer ${token}` }),
      },
      next: {
        tags: ["contact-us-data"],
        revalidate: REVALIDATE_TIME,
      },
    });

    if (!response.ok) {
      throw new Error(
        `Failed to fetch data: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching contact us details:", error);
    return { error: "Failed to fetch contact us details" };
  }
};
