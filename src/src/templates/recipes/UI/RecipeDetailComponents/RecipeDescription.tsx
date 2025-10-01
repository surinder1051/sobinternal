import { Box, Text } from "@dxp-feed/ui";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const RecipeDescription = ({ description }: any) => {
  const decoded: any = `${description}`;
  const words = decoded.trim().split(/\s+/);
  const truncated =
    words.length > 300 ? words.slice(0, 300).join(" ") + "..." : decoded;

  return (
    <Box className="[&>p]:text-[14px] [&>p]:mb-6 lg:mt-6">
      {RenderHTML(truncated)}
    </Box>
  );
};
export default RecipeDescription;
