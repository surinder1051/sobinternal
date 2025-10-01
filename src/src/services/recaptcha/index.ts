"use server";
import recaptchaApi from "./config";

export const verifyRecaptcha = async (token: string | null) => {
  try {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    const response = await recaptchaApi.post("/siteverify", null, {
      params: {
        secret: secretKey,
        response: token,
      },
    });

    return response.data;
  } catch (error) {
    console.error("reCAPTCHA verification failed:", error);
    return { success: false, error: "Verification failed" };
  }
};
