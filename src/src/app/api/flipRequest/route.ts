import axios from "axios";
import { NextRequest, NextResponse } from "next/server";
/*****
 * @handler   flipRequest
 * @method GET
 * @params locale
 * @params display_type
 * @params store-code (required)
 *
 */

export async function GET(req: NextRequest) {
  let response: any;
  try {
    let params = new URL(req.url).searchParams;
    let locale = params.get("locale");
    let display_type = params.get("display_type");
    let store_code = params.get("store_code");

  
    // axios request to get flyer data for i-frame and flyer id
    // access token provided by FLIP

    let flyer_config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${process?.env?.FLIP_FLYER_URL}?access_token=${process?.env?.FLIP_ACCESS_TOKEN}&locale=${locale}&store_code=${store_code}`,
      headers: {},
    };
    const flyer_response = await axios.request(flyer_config);
    let flyer_products = [];
    for (const flyerData of flyer_response.data) {
      // axios request for getting Products from FLIP api end Point
      // access token provided by FLIP
      let config = {
        method: "get",
        maxBodyLength: Infinity,
        url: `${process?.env?.FLIP_PRODUCT_URL}/${flyerData.id}/products?display_type=${display_type}&locale=${locale}&access_token=${process?.env?.FLIP_ACCESS_TOKEN}`,
        headers: {},
      };
      response = await axios.request(config);

      flyer_products.push({
        flyer_publication_id: flyerData?.id,
        products: response?.data,
      });
    }

    return NextResponse.json({
      response: {
        flyer_pdf_data: flyer_response.data,
        flyer_products: flyer_products,
      },
    });
  } catch (error: any) {
    console.log("error", { response: error?.response?.data });
    return NextResponse.json({ response: error?.response?.data });
  }
}
