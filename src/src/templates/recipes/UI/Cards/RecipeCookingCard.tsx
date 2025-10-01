import { Box, Text } from "@dxp-feed/ui";

interface RecipeCookingCardProps {
  label: string;
  value: number | string;
  imgLabel: string;
}

const RecipeCookingCard = ({
  label,
  value,
  imgLabel,
}: RecipeCookingCardProps) => {
  return (
    <Box
      as="div"
      className="py-3 pr-2 xs:pr-3 border-b  3xs:border-b-0 3xs:border-r last:border-b-0 last:border-r-0 border-[#ffffff70] flex 3xs:flex-col gap-2 items-start justify-start h-auto lg:h-full"
    >
      {imgLabel === "totalTime" && (
        <Text
          as="span"
          className="demo-icon icon-time text-brandPrimary text-[18px] w-6 h-6 flex items-center justify-center"
        ></Text>
      )}
      {imgLabel === "serving" && (
        <Text
          as="span"
          className="demo-icon icon-person text-brandPrimary text-[18px] w-6 h-6 flex items-center justify-center"
        ></Text>
      )}
      {imgLabel === "level" && (
        <Text
          as="span"
          className="demo-icon icon-cutlery text-brandPrimary text-[18px] w-6 h-6 flex items-center justify-center"
        ></Text>
      )}

      <Box as="div" className="flex flex-col justify-start items-center">
        <Text
          as="p"
          className="text-[14px] 3xs:text-[12px] 2xs:text-[13px] xs:text-[14px]  text-white font-thin text-left w-full"
        >
          {label}
        </Text>
        <Box className="text-[14px] 3xs:text-[13px]  xs:text-[14px] font-semibold text-white text-left w-full">
          {value}
        </Box>
      </Box>
    </Box>
  );
};
export default RecipeCookingCard;