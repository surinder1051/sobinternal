import db from "@/database/models";
import { verifyFocus } from "@/helpers/apimVerification";
import { safeJsonResponse } from "@/utils/apiResponse";
import { BB_OFFER_TYPE } from "@/utils/constant";
import { decrypt } from "@/utils/encrypt";
import { NextRequest, NextResponse } from "next/server";


// add offer to list
export async function POST(req: NextRequest) {
  try {
    if (req.method == "POST") {
      const isVerified: any = await verifyFocus(req);
      if (isVerified.code == 401) {
        return NextResponse.json({
          error: "Unauthorized, Missing or invalid Authorization token.",
          status: 401,
        },{
          status: 401,
        });
      }
      if (isVerified.code == 439) {
        return NextResponse.json({
          error: "Your session has expired. Please log in again to continue.",
          status: 401,
        },{
          status: 401,
        });
      }
      const uid = isVerified?.uid;
      let encryptedData = await req.json();
      let body = await JSON.parse(decrypt(encryptedData.data));
      //let body = await req.json();
      const {  offer_id, banner, offer_type, offer_description } = body;
      // for bulk insert
      //check if incoming data is in  Array
      let bulk_insert_payload: any = [];
      let addFavOffers;
      if (Array.isArray(body)) {
        for (const offers of body) {
          if (offer_description && typeof JSON.parse(offer_description ?? "") !== 'object' ) {
            return NextResponse.json(
              safeJsonResponse(
                {
                  error: "Please Provide valid Input.",
                  status: 400,
                },
                true
              )
            );
          }
          let data = {
            uid: uid,
            offer_id: offers?.offer_id,
            banner: offers?.banner,
            offer_type: offers?.offer_type,
            offer_description: offers?.offer_description,
          };
          const findOffers = await db.favouriteOffers.findOne({
            where: { uid: uid, offer_id: offers.offer_id },
          });
          if (findOffers) {
            continue;
          } else {
              bulk_insert_payload.push(data); 
          }
        }
      } else {
        if (!uid || !offer_id || !offer_description || !banner || !offer_type || typeof JSON.parse(offer_description) !==  'object' ) {
          return NextResponse.json(
            safeJsonResponse(
              {
                error: "Please Provide valid Input.",
                status: 400,
              },
              true
            )
          );
        }
        const findOffers = await db.favouriteOffers.findOne({
          where: { uid: uid, offer_id: offer_id },
        });
        if (findOffers) {
          return NextResponse.json(
            safeJsonResponse(
              {
                error: "Offer Already Added",
                status: 400,
              },
              true
            )
          );
        }
      }
      if (Array.isArray(body)) {
        addFavOffers = await db.favouriteOffers.bulkCreate(bulk_insert_payload);
      } else {
        addFavOffers = await db.favouriteOffers.create({...body, uid});
      }

      return NextResponse.json(
        // { response: addFavOffers }
        safeJsonResponse({ response: addFavOffers }, true)
      );
    } else {
      return NextResponse.json(
        safeJsonResponse(
          {
            error: "Method Not Allowed.",
            status: 405,
          },
          true
        )
      );
    }
  } catch (error: any) {
    console.error("Error processing request:", error);
    return NextResponse.json(safeJsonResponse({ error }, true));
  }
}

// delete offer from list
export async function DELETE(req: NextRequest) {
  try {
    const isVerified: any = await verifyFocus(req);
    if (isVerified.code == 401) {
      return NextResponse.json(
        safeJsonResponse({
        error: "Unauthorized, Missing or invalid Authorization token.",
        status: 401,
      },true));
    }
    if (isVerified.code == 439) {
      return NextResponse.json(
        safeJsonResponse({
        error: "Your session has expired. Please log in again to continue.",
        status: 401,
      },true));
    }
    const uid = isVerified?.uid;
    if (req.method == "DELETE") {
      let params = new URL(req.url).searchParams;
      const keys = [...params.keys()];
      console.log('keys', keys);

      let offer_id = params?.get("offer_id");
      if (keys.length === 0) {
        if (!uid) {
          return NextResponse.json(
            safeJsonResponse(
              {
                error: "uid and offer_id  is required.",
                status: 400,
              },
              true
            )
          );
        }
        const allOffers = await db.favouriteOffers.findAll({
          where: { uid: uid },
        });
        if (!allOffers?.length) {
          return NextResponse.json(
            safeJsonResponse(
              {
                error: "No Offers Found",
                status: 400,
              },
              true
            )
          );
        }
        await db.favouriteOffers.destroy({
          where: {
            uid: uid
          },
        });
        return NextResponse.json(
          safeJsonResponse(
            {
              response: "Offers Removed Successfully.",
            },
            true
          )
        );
      }
      if (!uid || !offer_id) {
        return NextResponse.json(
          safeJsonResponse(
            {
              error: "uid and offer_id  is required.",
              status: 400,
            },
            true
          )
        );
      }

      const findOffers = await db.favouriteOffers.findOne({
        where: { uid: uid, offer_id: offer_id },
      });
      if (!findOffers) {
        return NextResponse.json(
          safeJsonResponse(
            {
              error: "No Offer Found",
              status: 400,
            },
            true
          )
        );
      }
      await db.favouriteOffers.destroy({
        where: {
          uid: uid,
          offer_id: offer_id,
        },
      });
      return NextResponse.json(
        safeJsonResponse(
          {
            response: "Offer Removed Successfully.",
          },
          true
        )
      );
    }  else {
      return NextResponse.json(
        safeJsonResponse(
          {
            error: "Method Not Allowed.",
            status: 405,
          },
          true
        )
      );
    }
  } catch (error: any) {
    console.error("Error processing request:", error);
    return NextResponse.json(safeJsonResponse({ error }, true));
  }
}

// get all offers from list
export async function GET(req: NextRequest) {
  try {
    const isVerified: any = await verifyFocus(req);
    if (isVerified.code == 401) {
      return NextResponse.json({
        error: "Unauthorized, Missing or invalid Authorization token.",
        status: 401,
      });
    }
    if (isVerified.code == 439) {
      return NextResponse.json({
        error: "Your session has expired. Please log in again to continue.",
        status: 401,
      });
    }
    const uid = isVerified?.uid;
    const cn =  isVerified?.cardNumber;
    let response;
    if (req.method == "GET") {
      let banner = process.env.NEXT_PUBLIC_BANNER
      if (!uid) {
        return NextResponse.json(
          safeJsonResponse(
            {
              error: "uid is required.",
              status: 400,
            },
            true
          )
        );
      }
      response = await db.favouriteOffers.findAll({
        where: {
          uid: uid,
          banner: banner,
        },
      });
      if (response.length == 0) {
        return NextResponse.json(
          safeJsonResponse(
            {
              error: "No Offer Found",
              status: 400,
            },
            true
          )
        );
      };
      const basketBuilderOffers = response.filter((item: any) =>
        BB_OFFER_TYPE.includes(item.offer_type)
      );
      const favouriteOffers = response.filter(
        (item: any) => !basketBuilderOffers.includes(item)
      );
      return NextResponse.json(
        safeJsonResponse({ basketBuilderOffers, favouriteOffers }, true)
      );
    } else {
      return NextResponse.json({
        error: "Method Not Allowed.",
        status: 405,
      });
    }
  } catch (error: any) {
    console.error("Error processing request:", error);
    return NextResponse.json(safeJsonResponse({ error }, true));
  }
}
