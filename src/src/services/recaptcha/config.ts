"use server";
import axios from "axios";

const recaptchaApi = axios.create({
  baseURL: "https://www.google.com/recaptcha/api",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export default recaptchaApi;
