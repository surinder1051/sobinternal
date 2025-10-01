import { Box, ProgressBar } from "@dxp-feed/ui";

const RecipeProgressBar = ({ value = 40 }: { value: number }) => {
  return (
    <Box className="md:max-w-[141px] ">
      <ProgressBar
        percent={value}
        barColorClassName="bg-brandPrimary"
        className="px-[3px]"
      />
    </Box>
  );
};

export default RecipeProgressBar;
