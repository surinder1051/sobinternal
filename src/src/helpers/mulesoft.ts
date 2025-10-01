
import { MulesoftConfig, MulesoftUrl } from "@/utils/types/mulesoft";
import Mulesoft from "@dxp-feed/mulesoft";

/*****
* @object token_config
  purpose - configuration for verification mulesoft api with microsoft intranet
*/

const token_config: MulesoftConfig = {
    url: process.env?.MULESOFT_TOKEN_URL ?? " ",
    clientId: process.env?.MULESOFT_TOKEN_CLIENT_ID ?? " ",
    clientSecret: process.env?.MULESOFT_TOKEN_CLIENT_SECRET ?? " ",
    scope: process.env?.MULESOFT_TOKEN_SCOPE ?? " ",
  };
  
  /*****
  * @object allUrls
    purpose - mulesoft API urls pass need to pass in the mulesoft package instance  
  */
  export const all_urls: MulesoftUrl = {
    allOffersUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_ALL_OFFERS}`,
    offerUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_LOAD_OFFERS}`,
    validateMemberUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_VALIDATE_MEMBER}`,
    getMemberDetailUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_MEMBER_DETAIL}`,
    linkAccountUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_LINK_ACCOUNT}`,
    verificationCodeUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_VERIFICATION_CODE}`,
    resendCodeUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_RESEND_CODE}`,
    memberInquireUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_MEMBER_INQUIRE}`,
    memberHistoryUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_MEMBER_HISTORY}`,
    memberTransactionHistoryUrl: `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_MEMBER_TRANSACTION_HISTORY}`,
    memberHistoryLiteUrl : `${process.env?.MULESOFT_BASE_URL}${process.env?.MULESOFT_MEMBER_HISTORY_LITE}`,
  };
  
  /*****
  * @instance Mulesoft Package instance
    
  */
  export const mulesoftService = new Mulesoft(token_config, all_urls);
 