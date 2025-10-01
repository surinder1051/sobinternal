import ProductItemModal from "@/components/ProductItemModal";
import { useState } from "@/utils/hooks/reactUseCustomHooks";
import { Box, Tag, Text } from "@dxp-feed/ui";
import { decodeHtml } from "../../common/commonRecipeFunctions";

const AddToShoppingList = ({ item, measuringUnit }: { item: any, measuringUnit:string }) => {
  const [IsProductModalOpen, setIsProductModalOpen] = useState(false);
  return (
    <>
      <Box
        as="div"
        onClick={(event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
          event.stopPropagation();
          setIsProductModalOpen(true);
        }}
         id="add_to_shopping_list"
      >
        <Tag
          aria-label="Add to Shopping List"
          variant="success"
          className="bg-brandSecondary flex gap-1 md:gap-3 xl:gap-2 2xl:gap-3 font-[14px] [&>:last-of-type>span]:text-[18px] flex-col md:flex-row rounded-[12px] md:rounded-[200px] w-full md:w-auto  py-2 group px-2 3xs:px-4 justify-center h-full"
        >
          <Text
            as="span"
            className={`text-[24px] h-[24px] w-[24px] flex justify-center items-center text-white demo-icon icon-add-calender`}
          ></Text>
          <Text as="span" className="!m-0 text-[14px] xl:text-[13px] 2xl:text-[14px]">
            Add to Shopping List
          </Text>
        </Tag>
      </Box>

      {IsProductModalOpen && (
        <ProductItemModal
          modalHeading={"Add Ingredients to your List"}
          IsSingleIngredient={false}
          isOpen={IsProductModalOpen}
          onClose={() => {setIsProductModalOpen(false);
            document.body.style.touchAction = "";
          }}
          dataItems={decodeHtml(item?.title || "")}
          buttonText={`Done`}
          listOfProducts={item?.ingredients}
          clickedFrom={"recipepage"}
          measuringUnit={measuringUnit}
        />
      )}
    </>
  );
};
export default AddToShoppingList;
