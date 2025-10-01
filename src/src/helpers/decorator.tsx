import Script from "next/script";
import React from "react";

const Decorator = () => {
  const ga4Key = process.env.NEXT_PUBLIC_DEFAULT_GA4 ?? "";
  return (
    <Script
      async
      id="galinker"
      dangerouslySetInnerHTML={{
        __html: `
          function decorateUrl() {
              var urlString = "/";
              var ga = window['ga'];
              var tracker;
              if (ga && typeof ga.getAll === "function" && window.gaplugins !== undefined) {
                tracker = ga.getAll()[0]; // Uses the first tracker created on the page
                urlString = new window.gaplugins.Linker(tracker).decorate(urlString);
                var gaParams = new URLSearchParams(urlString.split('?')[1]); // Parse the /?_ga linker parameter
                return gaParams.get("_ga"); // Extract the "_ga" parameter
              }
              return null;
            }

            function getCookie(name) {
              var dc = document.cookie;
              var prefix = name + "=";
              var begin = dc.indexOf("; " + prefix);
              if (begin === -1) {
                begin = dc.indexOf(prefix);
                if (begin !== 0) return null;
              } else {
                begin += 2;
              }
              var end = document.cookie.indexOf(";", begin);
              if (end === -1) {
                end = dc.length;
              }
              return decodeURIComponent(dc.substring(begin + prefix.length, end));
            }

            function glDecorateUrl() {
              let glGeneration = "";
              var ga = window['ga'];
              if (ga && typeof ga.getAll === "function" && window.google_tag_data.glBridge !== undefined) {
                glGeneration = window.google_tag_data.glBridge.generate({
                  _ga: getCookie("_ga")?.slice(6),      
                  _ga_${ga4Key?.split("-").join("_")}: getCookie("_ga_${ga4Key}")?.slice(6), // Correctly referencing the GA4 key
                });
              }
              return glGeneration;
            }

            function OptanonWrapper() { 
                // var OABCcookieName = "OptanonAlertBoxClosed";
                // var bannerAcceptBtn = document.getElementById("onetrust-accept-btn-handler");
                // var pcAllowAllBtn = document.getElementById("accept-recommended-btn-handler");
                // var pcSaveBtn = document.getElementsByClassName("save-preference-btn-handler onetrust-close-btn-handler")[0];
                // var OABCcookie = getCookie(OABCcookieName);
            
                // if (!OABCcookie && bannerAcceptBtn) {
                //     bannerAcceptBtn.addEventListener('click', function() {
                //         location.reload();
                //     });
                // }
                // if (pcAllowAllBtn)
                //     pcAllowAllBtn.addEventListener('click', function() {
                //         location.reload();
                //     });
                // if(pcSaveBtn){
                //     pcSaveBtn.addEventListener('click', function() {
                //         setTimeout(function() {
                //         location.reload();
                //     }, 1000)
                //     });
                // }
            }
        `,
      }}
    />
  );
};

export default Decorator;
