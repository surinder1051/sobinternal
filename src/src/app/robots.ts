import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/shopping-list/$",
        "/recipes/my-recipe-lists$"
      ],
      disallow: [
        "/private/",
        "/_not-found/",
        "/change-password/",
        "/maintenance/",
        "/my-profile/",
        "/verified-prices/",
        "/verify-card/",
        "/VerifyAccount/",
        "/manage-list/",
        "/recipes/my-recipe-lists/",
        "/shopping-list/",
      ],
    },
  };
}
