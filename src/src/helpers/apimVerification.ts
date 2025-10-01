import NodeRSA, { FormatComponentsPublic } from "node-rsa";
import jwt from "jsonwebtoken";
import NodeCache from "node-cache";
import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_APIM_API_URL || "";
const SUBSCRIPTION_KEY = process.env.NEXT_APIM_SUBSCRIPTION_KEY || "";

const myCache = new NodeCache({
  stdTTL: parseInt(process.env.NEXT_PUB_CACHE_TIME || ""),
});

// console.log(myCache,"myCache")
const getGigyaPublicKey = async (forceRefresh = false) => {
  const lastFetchTime = myCache.get<number>("pubKeyLastFetched") || 0;
  const now = Date.now();

  // If no force refresh, and key is available, return from cache
  if (!forceRefresh && myCache.get("pubKey") && myCache.get("pubKeyKid")) {
    return {
      pubKey: myCache.get("pubKey"),
      pubKeyKid: myCache.get("pubKeyKid"),
    };
  }

  try {
    const response = await fetch(`${API_URL}/jwt/publicKey`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
        "Content-Type": "application/json",
      },
    });

    const apiData = await response.json();

    if (!apiData || !apiData.n || !apiData.e || !apiData.kid) {
      throw new Error("Invalid Gigya public key response");
    }

    const pubKey = new NodeRSA();
    pubKey.importKey(
      {
        n: Buffer.from(apiData.n, "base64"),
        e: Buffer.from(apiData.e, "base64"),
      },
      "components-public"
    );

    const exportedKey = pubKey.exportKey([
      "public",
    ] as unknown as FormatComponentsPublic);

    myCache.set("pubKey", exportedKey);
    myCache.set("pubKeyKid", apiData.kid);
    myCache.set("pubKeyLastFetched", now);

    return {
      pubKey: exportedKey,
      pubKeyKid: apiData.kid,
    };
  } catch (error) {
    console.error("Error fetching Gigya public key:", error);
    throw new Error("Failed to fetch public key");
  }
};

export const verifyGigyaToken = async (token: string) => {
  if (!token || token === "false") {
    return { error: false };
  }

  try {
    const tokenHeader = JSON.parse(
      Buffer.from(token.split(".")[0], "base64").toString()
    );

    const { pubKey, pubKeyKid } = await getGigyaPublicKey();
    
    if (tokenHeader.kid !== pubKeyKid) {
      const lastFetched = myCache.get<number>("pubKeyLastFetched") || 0;
      const now = Date.now();
      const thirtyMinutes = parseInt(process.env.NEXT_TOKEN_TIMEOUT || "") || 30 * 60 * 1000;

      if (now - lastFetched > thirtyMinutes) {
        const refreshedKey = await getGigyaPublicKey(true);
        if (tokenHeader.kid !== refreshedKey.pubKeyKid) {
          return { error: true, message: "Invalid KID in token", code: 439 };
        }
        const verified = jwt.verify(
          token,
          refreshedKey.pubKey as jwt.Secret | jwt.PublicKey
        );

        return { error: false, verified };
      }

      return { error: true, message: "Invalid KID in token", code: 439 };
    }

    const verified = jwt.verify(token, pubKey as jwt.Secret | jwt.PublicKey);
    return { error: false, verified };
  } catch (err) {
    return {
      error: true,
      message: (err as unknown as { message: string }).message,
      code: 439,
    };
  }
};


export const verifyFocus = async (req: any) => {
  let authorization;
  if (typeof req.headers.get === "function") {
    // Fetch-style: Headers object (Middleware, Edge, Fetch API)
    authorization = req.headers.get("focus");
  } else {
    // Node.js-style: plain object (API Routes, Express)
    authorization = req.headers["focus"];
  }
  if (!authorization) {
    return {
      status: false,
      message: "Request could not be authenticated.",
      code: 401,
    };
  }
  const verification: any = await verifyGigyaToken(authorization);
  if (verification.error && verification.code === 439) {
    return {
      status: false,
      message: "Your session has expired. Please log in again to continue.",
      code: 439,
    };
  }
  return {
    status: true,
    uid: verification?.verified?.sub,
    cardNumber: verification?.verified["data.scene.cardNumber"] ?? "",
    name: verification?.verified["profile.firstName"],
  };
};
