import { dataLayerShareWithFriend } from "@/helpers/dataLayer";
import { Button, Text } from "@dxp-feed/ui";

const EmailShareBtn = ({
  item,
  currentUrl,
  handleShareAlgoliaEvent,
}: {
  item: any;
  currentUrl: string;
  handleShareAlgoliaEvent: () => void;
}) => {
  const emailShareHandler = () => {
    dataLayerShareWithFriend({
      event: "cta_click",
      recipe_name: item?.title,
      eventName: "Email",
      page_title: document.title,
      item: "Recipe Detail Page",
    });
    handleShareAlgoliaEvent();
    const subject = encodeURIComponent("Check out this amazing recipe!");
    const body = encodeURIComponent(
      `${item?.title} ${item?.description?.length ? `\n\n ${item?.description}` : ""}\n\n ${currentUrl}\n
       `
    );
    const mailtoUrl = `mailto:?subject=${subject}&body=${body}`;
    window.open(mailtoUrl, "_self");
  };

  return (
    <Text
      as="li"
      className="cursor-pointer"
      onClick={emailShareHandler}
      tabIndex={0}
    >
      <Button
        variant="icon"
        size="none"
        className="w-full h-full"
        aria-label="email"
      >
        <Text
          as="span"
          className="demo-icon icon-envelope max-w-[20px] max-h-[20px] text-[15px] mr-1"
        ></Text>
      </Button>
    </Text>
  );
};
export default EmailShareBtn;
