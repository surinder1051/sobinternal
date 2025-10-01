import { verifyFocus } from "@/helpers/apimVerification";
import { all_urls, mulesoftService } from "@/helpers/mulesoft";
import { safeJsonResponse } from "@/utils/apiResponse";
import { getCache, setCache } from "@/utils/cacheHandler";
import { CACHE_KEYS, CACHE_TTL } from "@/utils/constant";
import { decrypt } from "@/utils/encrypt";
import { MulesoftUrlKey } from "@/utils/types/mulesoft";
import { NextRequest, NextResponse } from "next/server";
import  newrelic  from "newrelic";

/*****
* @object  urlKey
* purpose - to hide url from request
  
*/
const url_key: MulesoftUrlKey = {
  allOffers: process.env?.MULESOFT_ALL_OFFERS ?? " ",
  loadOffers: process.env?.MULESOFT_LOAD_OFFERS ?? " ",
  validateMember: process.env?.MULESOFT_VALIDATE_MEMBER ?? " ",
  memberInquire: process.env?.MULESOFT_MEMBER_INQUIRE ?? " ",
};

/*****
* @handler   offerRequest
* @method POST
* @body type json {url key and payload object }
* purpose - Single Api wrapper used to Hit All Mulesoft Api based on key and payload
* 
  
*/
export async function POST(req: NextRequest) {
  try {
    interface RequestBody {
      key: keyof MulesoftUrlKey;
      payload: any;
    }
    let cardNumber: string;
    let isVerified: any;
    const emailCheck = req.headers.get("is-email");
    const referer= req.headers.get("referer") ?? ''
    let refererPath= new URL(referer)?.pathname;
    refererPath = refererPath.includes('products')? 'products': refererPath
    if (emailCheck == "false") {
      const authHeader = req.headers.get("focus");
      if (!authHeader) {
        return NextResponse.json(
          safeJsonResponse(
            { message: "Request could not be authenticated.", status: 401 },
            true
          )
        );
      }
      isVerified = await verifyFocus(req);
      if (isVerified.code == 401) {
        return NextResponse.json({
          error: "Unauthorized, Missing or invalid Authorization token.",
          status: 401,
        },{
          status: 401,
        });
      }
      if (isVerified.error && isVerified.code === 439) {
        return NextResponse.json(
          safeJsonResponse(
            {
              message:
                "Your session has expired. Please log in again to continue.",
              status: 439,
            },
            true
          )
        );
      }
    }
    const encryptedData = await req.json();
    const body: RequestBody = await JSON.parse(decrypt(encryptedData.data));
    //const body: RequestBody = await req.json();
    let url, response;
    const { key, payload } = body;
    url = `${process.env?.MULESOFT_BASE_URL}${url_key[key]}`;
    if (!key) {
      return NextResponse.json(
        safeJsonResponse(
          {
            response: {
              error: {
                details: [
                  {
                    code: "400",
                    message: "Key is required.",
                    target: "BAD_REQUEST",
                  },
                ],
              },
            },
          },
          true
        )
      );
    }
    let token;
    token = await getCache(CACHE_KEYS.MULESOFT_TOKEN);
    if (!token || token == "undefined") {
      token = await mulesoftService.createToken();
      setCache(
        CACHE_TTL.MULESOFT_TOKEN_EXPIRY,
        CACHE_KEYS.MULESOFT_TOKEN,
        token
      );
    };
    cardNumber = emailCheck == "false" ? isVerified?.cardNumber : payload?.cardNumber;
    const uid = isVerified?.uid;
    const pathname = ["/", "/offers", "products"];
    switch (url) {
      case all_urls.allOffersUrl: {
          if (!pathname.includes(refererPath)){
          // Check if redis cache has mulesoft data
          const mulesoftOffers = await getCache(`${CACHE_KEYS.MULESOFT_OFFER}_${uid}`);
          if (mulesoftOffers) {
            return NextResponse.json(
              safeJsonResponse((mulesoftOffers), true)
            );
          }
        }
        response = await mulesoftService.getMemberAllOffers(
          token,
          cardNumber,
          payload.legacy,
          payload.daysRange,
          payload.preferredLanguage,
          payload?.personalizedOfferStatus
        );
        //set mulesoft offers 
        setCache(CACHE_TTL.MULESOFT_OFFER_EXPIRY, `${CACHE_KEYS.MULESOFT_OFFER}_${uid}`, "true");
        break;
      }

      case all_urls.offerUrl:
        response = await mulesoftService.loadOffers(
          token,
          payload.user_id,
          cardNumber,
          payload.legacy,
          payload.offers
        );
        break;
      case all_urls.validateMemberUrl:
        response = await mulesoftService.validateMember(
          token,
          payload?.emailOfferUniqueIdentifier,
          cardNumber,
          payload?.legacy
        );
        break;

      case all_urls.memberInquireUrl:
        response = await mulesoftService.memberInquire(token, cardNumber);
        break;

      default:
        return NextResponse.json(
          safeJsonResponse(
            {
              response: {
                error: {
                  details: [
                    {
                      code: "400",
                      message: `Unsupported key: ${key}`,
                      target: "BAD_REQUEST",
                    },
                  ],
                },
              },
            },
            true
          )
        );
    }
    
    // What - Set Error Message 
    // When - If http throws error response
    if (response?.error?.details && response?.error?.details?.[0] && response?.error?.details?.[0]?.message) {
        newrelic?.addCustomAttribute('response.body.error',response?.error['details']?.[0]?.message)
        newrelic?.addCustomAttribute('response.body.errorCode',response?.error['details']?.[0]?.code)
      }

    return NextResponse.json(
      //{response}
      safeJsonResponse(response, true)
    );
  } catch (error: any) {
    console.log("error", error?.response);
    return NextResponse.json(
      safeJsonResponse(
        {
          response: {
            error: {
              details: [
                {
                  code: "400",
                  message: error,
                  target: "BAD_REQUEST",
                },
              ],
            },
          },
        },
        true
      ),
      { status: 400 }
    );
  }
}
