import { NextRequest, NextResponse } from "next/server";
import { safeJsonResponse } from "@/utils/apiResponse";
import db from "@/database/models";
import { contestFormData } from "@/helpers/fieldValidation/contest";
import { encryptObject } from "@/helpers/noncehelper";

import axios from "axios";
import {
  SALESFORCE_CLIENT_ID,
  SALESFORCE_CLIENT_SECRET,
  SALESFORCE_ACCOUNT_ID,
  SALESFORCE_TOKEN_URL,
  SALESFORCE_POST_URL,
  BANNER_NAME,
} from "@/utils/constant";

const generateAccessToken = async () => {
  const data = JSON.stringify({
    grant_type: "client_credentials",
    client_id: SALESFORCE_CLIENT_ID,
    client_secret: SALESFORCE_CLIENT_SECRET,
    account_id: SALESFORCE_ACCOUNT_ID,
  });

  const config = {
    method: "post",
    maxBodyLength: Infinity,
    url: SALESFORCE_TOKEN_URL,
    headers: {
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    const response = await axios.request(config);
    return { access_token: response?.data?.access_token, error: false };
  } catch (error: any) {
    return {
      access_token: "",
      error: {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      },
    };
  }
};

const SalesForcePostData = async (access_token: any, fromData: any) => {
  const data = JSON.stringify({
    items: [
      {
        ...fromData,
        Banner: BANNER_NAME,
      },
    ],
  });

  const config = {
    method: "post",
    maxBodyLength: Infinity,
    url: SALESFORCE_POST_URL,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access_token}`,
    },
    data: data,
  };

  try {
    const response = await axios.request(config);
    return { requestId: response?.data?.requestId, err: false };
  } catch (error: any) {
    return {
      access_token: "",
      error: {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      },
    };
  }
};

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    /* zod validation for requesting form data */
    const parsedBody = contestFormData.safeParse(data);
    if (!parsedBody.success) {
      return NextResponse.json(
        { error: parsedBody.error.errors },
        { status: 400 }
      );
    }

    /* Extract form data */
    const { Email, contest_id }: any = data;
    const enc_email = encryptObject({ email: Email });

    /* Verify if email allready exist */
    const exist = await db.contest.findOne({
      where: {
        email: enc_email,
        banner_name: BANNER_NAME,
        contest_id: contest_id,
      },
    });

    if (exist) {
      const details = [{ message: "You have allready submitted the contest." }];
      return NextResponse.json(
        safeJsonResponse({ details, status: 422 }, true)
      );
    }

    /* generation access token for salesfoce */
    const { access_token, error }: any = await generateAccessToken();
    if (error?.status == 401) {
      const details = [
        {
          message: error?.data?.error_description,
          errorDetails: error,
        },
      ];
      return NextResponse.json(
        safeJsonResponse({ details, status: 422 }, true)
      );
    }

    /* submiting sales force data */
    const { requestId, err }: any = await SalesForcePostData(
      access_token,
      data
    );
    if (err?.status == 401) {
      const details = [
        {
          message: err?.data?.error_description,
          errorDetails: err,
        },
      ];
      return NextResponse.json(
        safeJsonResponse({ details, status: 422 }, true)
      );
    }

    /* Save form data in database */
    const create_contest = await db.contest.create({
      requestId: encryptObject(requestId),
      email: enc_email,
      contest_id: contest_id,
      banner_name: BANNER_NAME,
    });
    return NextResponse.json(safeJsonResponse({ data: create_contest }, true));
  } catch (error) {
    const details = [
      { message: "An error occurred while inserting the formdata.", error },
    ];
    return NextResponse.json(safeJsonResponse({ details, status: 422 }, true));
  }
}
