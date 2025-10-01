import { dataLayerShareWithFriend } from "@/helpers/dataLayer";
import { Button, Text } from "@dxp-feed/ui";

const FacebookShareBtn = ({
  item,
  currentUrl,
  handleShareAlgoliaEvent,
}: {
  item: any;
  currentUrl: string;
  handleShareAlgoliaEvent: () => void;
}) => {
  /** Facebook Share **/
  const facebookShareHanlder = () => {
    dataLayerShareWithFriend({
      event: "cta_click",
      recipe_name: item?.title,
      eventName: "Facebook",
      page_title: document.title,
      item: "Recipe Detail Page",
    });
    handleShareAlgoliaEvent();

    const shareUrl = "https://www.facebook.com/sharer/sharer.php";
    window.open(`${shareUrl}?u=${encodeURIComponent(currentUrl)}`, "_blank");
  };

  return (
    <Text
      as="li"
      className="cursor-pointer"
      onClick={facebookShareHanlder}
      tabIndex={0}
    >
      <Button
        variant="icon"
        size="none"
        className="w-full h-full"
        aria-label="facebook"
      >
        <Text
          as="span"
          className="demo-icon icon-facebook-round text-[18px]"
        ></Text>
      </Button>
    </Text>
  );
};
export default FacebookShareBtn;
