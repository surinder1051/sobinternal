
import Script from "next/script";
import React from "react";


const GigyaAddons = () => {
  return (
    <Script
      async
      id={"handle-datalayer-events"}
      dangerouslySetInnerHTML={{
        __html: `function dl_handle_submission(response) {
              if (response?.screen == "gigya-update-profile-screen") {
                const refreshScene = document.getElementById("refresh_scene_flow");
                refreshScene.click();
              }
             let prefrenceData = {
             vegan:"Dairy-free",
             vegetarian:"egg-free",
             kosher:"groundnut-free",
            lowSodium:"nut-free",
             glutenFree:"groundnut-free",
            lactoseFree:"lactose-free"
               }
              if (response.response.errorCode === 0) {
              if (response?.screen == "dietary-preferences-screen") {
               let preferValue=[]
                for (const ele in response.data.lifestyles) {
                  if(response.data.lifestyles[ele] === true){
                  preferValue.push(prefrenceData[ele])
                  }
                }
                 setPreferencesToSpoonguru(preferValue)
                }
                if(response?.screen === "gigya-forgot-password-screen"){
                  dataLayer.push({
                        'event': 'password_management',
                        'param1': 'forgot',
                        'param2': 'success',
                        'param4': 'Forgot Password'
                  });
                }
                if(response?.screen === "gigya-reset-password-screen"){
                  dataLayer.push({
                        'event': 'password_management',
                        'param1': 'reset',
                        'param2': 'success',
                        'param4': 'Reset Password'
                  });
                }
                if(response?.screen === "gigya-change-password-screen"){
                  dataLayer.push({
                        'event': 'password_management',
                        'param1': 'change',
                        'param2': 'success',
                        'param4': 'Change Password'
                  });
                }
                if (response?.screen === "gigya-subscribe-with-email-screen") {
                  dataLayer.push({
                        'event': 'email_acquisition',
                        'param1': 'subscription',
                        'param2': 'form_submitted',
                        'param4': 'Subscription'
                  });
                }
            }
          }`,
      }}
    />
  );
};

export default GigyaAddons;
