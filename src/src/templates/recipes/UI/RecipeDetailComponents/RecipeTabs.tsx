import { Box, Tab, TabPanel, Tabs } from "@dxp-feed/ui";
import RecipeIngredients from "../../_components/RecipeIngredients";
import RecipeSteps from "../../_components/RecipeSteps";

const RecipeTabs = ({
  item,
  aemData,
  handlePrintIngredient,
}: {
  item: any;
  aemData: any;
  handlePrintIngredient: any;
}) => {
  const tabs = [
    {
      uid: "89851d35",
      label: "Ingredients",
      content: (
        <RecipeIngredients
          ingredients={item?.ingredients}
          aemData={aemData}
          handlePrintIngredient={handlePrintIngredient}
        />
      ),
    },
    {
      uid: "89851d34",
      label: "Directions",
      content: (
        <RecipeSteps steps={item?.steps?.filter(Boolean)} aemData={aemData} title={`${item?.title}`} />
      ),
    },
  ];

  return (
    <Box as="div" className="flex md:hidden w-full">
      <Tabs>
        <Box as="div" className="flex flex-col w-full">
          <Box as="div" className="flex">
            {tabs?.map((tab, tabKey) => (
              <Tab
                key={tab?.uid + tabKey}
                index={tabKey}
                label={tab.label}
                className="cursor-pointer rounded-tl-lg rounded-tr-lg rounded-b-none text-center !text-[14px] !border-0 !py-3"
              />
            ))}
          </Box>
          {tabs?.map((tab, tabKey) => (
            <TabPanel key={tab?.uid + tabKey} index={tabKey} className="">
              {tab.content}
            </TabPanel>
          ))}
        </Box>
      </Tabs>
    </Box>
  );
};
export default RecipeTabs;
