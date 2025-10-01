import { dataLayerShareWithFriend } from "@/helpers/dataLayer";
import { Button, Text } from "@dxp-feed/ui";

const XShareBtn = ({
  item,
  currentUrl,
  handleShareAlgoliaEvent,
}: {
  item: any;
  currentUrl: string;
  handleShareAlgoliaEvent: () => void;
}) => {
  /** X Share **/
  const xShareHandler = () => {
    dataLayerShareWithFriend({
      event: "cta_click",
      recipe_name: item?.title,
      eventName: "X",

      page_title: document.title,
      item: "Recipe Detail Page",
    });
    handleShareAlgoliaEvent();
    const text = encodeURIComponent(item?.title);
    const url = encodeURIComponent(currentUrl);
    const hashtags = encodeURIComponent("recipes,food,sobeys");
    const twitterUrl = `https://x.com/intent/tweet?text=${text}&url=${url}&hashtags=${hashtags}`;
    window.open(twitterUrl, "_blank");
  };

  return (
    <Text
      as="li"
      className="cursor-pointer"
      onClick={xShareHandler}
      tabIndex={0}
    >
      <Button
        variant="icon"
        size="none"
        className="w-full h-full"
        aria-label="twitter"
      >
        <Text as="span" className="demo-icon icon-twitter text-[15px]"></Text>
      </Button>
    </Text>
  );
};
export default XShareBtn;
