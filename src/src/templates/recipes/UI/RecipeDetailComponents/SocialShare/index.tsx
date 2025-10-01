import useInteractionEventAnalytics from "@/utils/hooks/useInteractionEventAnalytics";
import EmailShareBtn from "./EmailShareBtn";
import FacebookShareBtn from "./FacebookShareBtn";
import XShareBtn from "./XShareBtn";

const SocialShareBtn = ({
  item,
  currentUrl,
}: {
  item: any;
  currentUrl: string;
}) => {
  const handleEvent = useInteractionEventAnalytics();

  const handleShareAlgoliaEvent = () => {
    if (item?.objectID) {
      handleEvent({ id: item?.objectID, type: "recipes", eventType: "share" });
    }
  };
  return (
    <>
      <FacebookShareBtn
        item={item}
        currentUrl={currentUrl}
        handleShareAlgoliaEvent={handleShareAlgoliaEvent}
      />
      <XShareBtn
        item={item}
        currentUrl={currentUrl}
        handleShareAlgoliaEvent={handleShareAlgoliaEvent}
      />
      <EmailShareBtn
        item={item}
        currentUrl={currentUrl}
        handleShareAlgoliaEvent={handleShareAlgoliaEvent}
      />
    </>
  );
};
export default SocialShareBtn;
