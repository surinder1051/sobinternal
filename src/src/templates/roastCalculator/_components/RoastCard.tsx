import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { Card, CardHeader } from "@dxp-feed/ui/Card";
import { Text } from "@dxp-feed/ui/Text";
import { useState } from "@/utils/hooks/reactUseCustomHooks";
import { RenderHTML } from "@/helpers/ServerFuncytions";

interface RoastCardProps {
  handleClick?: (index: number) => void;
  id?: any;
  index?: number;
  data?: any;
  selectedCard?: any;
  resultCards?: boolean | null;
}

const RoastCard: React.FC<RoastCardProps> = ({
  handleClick = () => {},
  index,
  data,
  selectedCard,
  resultCards,
}) => {
  const [isClicked, setIsClicked] = useState<boolean>(false);

  const handleCardClick = () => {
    setIsClicked(!isClicked);
    if (typeof handleClick === "function" && index !== undefined) {
      handleClick(index);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter") {
      handleCardClick();
    }
  };

  return (
    <Box
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-pressed={isClicked}
    >
      <Card className={`relative pb-10 ${resultCards ? "cursor-pointer" : "cursor-auto" }`} onClick={handleCardClick}>
        <Box
          as="div"
          className="relative bg-gray-200 min-h-[150px] overflow-hidden pt-[53%]"
        >
          <ImageWrapper
            src={
              data?.featuredImage?._publishUrl ??
              "/assets/placeholder-image.jpg"
            }
            alt="recipes-items"
            fill
            className={`absolute top-0 left-0 object-cover ${!selectedCard && resultCards && "grayscale"}`}
          />
        </Box>
        <CardHeader className="border-none flex flex-col gap-2 pb-2">
          <Text
            as="h4"
            className={`text-base font-bold ${!selectedCard && resultCards && "text-grey900"}`}
          >
            {data?.title}
          </Text>
          <Text
            as="p"
            className="text-[14px] text-grey900 font-normal pb-4 [&>p:last-child>em]:absolute [&>p:last-child>em]:bottom-6"
          >{RenderHTML(data?.description?.html)}</Text>
        </CardHeader>
      </Card>
    </Box>
  );
};

export default RoastCard;
