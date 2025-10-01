export const accountLinkingMessage = (code: any, message: any) => {
  switch(code) {
    case "6001":
      return "The request could not be completed. Please try again. If you are still experiencing issues, please contact us at <a href='tel:18669480196' class='error-phn underline'>1-866-948-0196</a> for support. (6001)";
    case "6002":
      return "Please ensure you have a valid email address added to your Scene+ account. Please try again or contact Scene+ support at <a href='tel:18665862805' class='error-phn underline'>1-866-586-2805</a>. (6002)";
    case "6101":
      return "There was an issue linking this Scene+ card to your account. Please contact us at <a href='tel:18669480196' class='error-phn underline'>1-866-948-0196</a> for support. (6101)";
    case "6104":
      return "There is an issue with your Scene+ account. Please contact Scene+ support at <a href='tel:18665862805' class='error-phn underline'>1-866-586-2805</a>.";
    case "6105":
      return "This Scene+ card has not been registered. Please complete the registration process by visiting Register for Scene+ (sceneplus.ca). If you are still experiencing issues, please contact Scene+ support at <a href='tel:18665862805' class='error-phn underline'>1-866-586-2805</a>. (6105)";
    case "6103":
      return "There is an issue with your Scene+ account. Please contact Scene+ support at <a href='tel:18665862805' class='error-phn underline'>1-866-586-2805</a>.";
    case "100":
      return "The request could not be completed. Please try again. If you are still experiencing issues, please contact us at <a href='tel:18669480196' class='error-phn underline'>1-866-948-0196</a> for support. (100)";
    case "401":
      return "The request could not be completed. Please try again. If you are still experiencing issues, please contact us at <a href='tel:18669480196' class='error-phn underline'>1-866-948-0196</a> for support. (401)";
    case "504":
      return "The request could not be completed. Please try again. If you are still experiencing issues, please contact us at <a href='tel:18669480196' class='error-phn underline'>1-866-948-0196</a> for support. (504)";
    case "500":
      return "The request could not be completed. Please try again. If you are still experiencing issues, please contact us at <a href='tel:18669480196' class='error-phn underline'>1-866-948-0196</a> for support. (500)";
    default:
      return message.endsWith(".") ? message : message + ".";
  }
};
