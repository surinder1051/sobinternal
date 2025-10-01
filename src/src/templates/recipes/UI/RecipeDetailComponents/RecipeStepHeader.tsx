import { Box, Text } from "@dxp-feed/ui";
 
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import RecipeProgressBar from "./RecipeProgressBar";
 
const RecipeStepHeader = ({
  progressPercentage,
  show,
}: {
  progressPercentage: number;
  show: boolean;
}) => {
  const { aemDetail: aemData } = useAppSelector((state) => state.AemModalSlice);
  return (
    <Box className="flex justify-between items-center">
      <Text as="h2" className="title-secondary hidden md:flex">
        {aemData?.directions}
      </Text>
      {show && (
        <Box className="min-w-full md:!min-w-[141px] mt-6 md:mt-0">
          <RecipeProgressBar value={progressPercentage} />
        </Box>
      )}
    </Box>
  );
};
export default RecipeStepHeader;