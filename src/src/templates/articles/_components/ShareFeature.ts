import { dataLayerShareWithFriend } from "@/helpers/dataLayer";
const ORIGIN_QA = process.env.NEXT_PUBLIC_OTHER_URL;
const ORIGIN = process.env.NEXT_PUBLIC_BASE_URL;

/** Facebook Share **/
const facebookShareHanlder = (item: any, path: string) => {
  console.log(item, "itee,,,,,");
  dataLayerShareWithFriend({
    event: "cta_click",
    recipe_name: item?.title,
    eventName: "Facebook",
    page_title: document.title,
  });

  const shareData = {
    url: `${ORIGIN_QA}${path}`,
    image: `${item?.featuredImage}`,
    title: `${item?.title}`,
    description: `${item?.metaDescription}`,
  };
  const shareUrl = "https://www.facebook.com/sharer/sharer.php";
  // window.open(`${shareUrl}?u=${encodeURIComponent(currentUrl)}`, "_blank");
  window.open(
    `${shareUrl}?u=${encodeURIComponent(`${ORIGIN}/recipes/social-share?shareData=${btoa(JSON.stringify(shareData))}`)}`
  );
};

/** X Share **/
const xShareHandler = (item: any, path: string) => {
  dataLayerShareWithFriend({
    event: "cta_click",
    recipe_name: item?.title,
    eventName: "X",

    page_title: document.title,
  });
  const pageUrl = ORIGIN + path;

  const text = encodeURIComponent(item?.title);
  const url = encodeURIComponent(pageUrl);
  const hashtags = encodeURIComponent("articles,food,sobeys");
  const twitterUrl = `https://x.com/intent/tweet?text=${text}&url=${url}&hashtags=${hashtags}`;
  window.open(twitterUrl, "_blank");
};
/** Email Share **/
const emailShareHandler = (item: any, path: string) => {
  const currentUrl = ORIGIN + path;

  dataLayerShareWithFriend({
    event: "cta_click",
    recipe_name: item?.title,
    eventName: "Email",
    page_title: document.title,
  });
  const subject = encodeURIComponent("Check out this amazing recipe!");
  const body = encodeURIComponent(
    `Title: ${item?.title} ${item?.description?.length ? `\n Description: ${item.description}` : ""}\nLink: ${currentUrl}\nImage : ${`${item?.featuredImage || item?.featuredImage}`}\n
       `
  );
  const mailtoUrl = `mailto:?subject=${subject}&body=${body}`;
  window.open(mailtoUrl, "_self");
};

const pinterestShareHandler = (item: any, path: string) => {
  const currentUrl = `${ORIGIN}${path}`;
  console.log(item, "itee,,,,,");
  dataLayerShareWithFriend({
    event: "cta_click",
    recipe_name: item?.title,
    eventName: "Pinterest",
    page_title: document.title,
  });

  const shareUrl = "https://www.pinterest.com/pin/create/button/";
  const pinterestUrl = `${shareUrl}?url=${encodeURIComponent(currentUrl)}&media=${encodeURIComponent(item?.featuredImage)}&description=${encodeURIComponent(item?.metaDescription || item?.title)}`;

  window.open(pinterestUrl, "_blank");
};

export {
  emailShareHandler,
  xShareHandler,
  facebookShareHanlder,
  pinterestShareHandler,
};
