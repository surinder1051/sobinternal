import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import RoastCalculate from "./RoastCalculatePanel";
import RoastCalculatorResult from "./RoastCalculatorResult";
import RenderedRelatedRecipe from "./RelatedRecipeCard";
import RoastContent from "./RoastContentBox";

const Calculator: any = () => {
  return (
    <>
      <RoastContent />
      <Box as="div" className="bg-grey100 py-6">
        <SiteContainer>
          <Box as="div" className="flex flex-col gap-6">
            <RoastCalculate />
            <RoastCalculatorResult />
            <RenderedRelatedRecipe />
          </Box>
        </SiteContainer>
      </Box>
    </>
  );
};
export default Calculator;
