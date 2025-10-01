import { printRecipeDetails } from "@/helpers/dataLayer";
import { Button, Text } from "@dxp-feed/ui";
import { useReactToPrint } from "react-to-print";

const PrintBtn = ({ item, contentRef }: any) => {
  const handlePrint = useReactToPrint({
    contentRef: contentRef,
    onAfterPrint: () => {
      printRecipeDetails({
        event: "cta_click",
        recipe_name: item?.title || "",
        button_trigger: "Print",
        page_title: document.title,
        page_heading: "Recipe Detail Page",
      });
    },
  });
  return (
    <Text as="li" className="cursor-pointer" onClick={handlePrint} tabIndex={0}>
      <Button
        variant="icon"
        size="none"
        className="w-full h-full"
        aria-label="print"
      >
        <Text
          as="span"
          className="demo-icon icon-print text-[20px] text-brandWhite"
        ></Text>
      </Button>
    </Text>
  );
};
export default PrintBtn;
