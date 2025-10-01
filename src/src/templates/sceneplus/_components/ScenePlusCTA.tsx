import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { Button } from "@dxp-feed/ui/Button";
import Link from "@/components/Link";
import { RecipeImage } from "@/utils/constant";
const ScenePlusCTA: React.FC = (props: any) => {
  const data = props?.props;
  return (
    <Box as="div">
      <SiteContainer>
        <Box className="flex  flex-col sm:flex-row items-center bg-brandBlack text-brandWhite  gap-6 lg:gap-0 p-6 lg:py-6 lg:px-12 rounded-xl justify-between">
          <Box className="flex justify-start  gap-6 2lg:gap-16 flex-col  sm:flex-row w-full">
            <Box>
              {data?.image && (
                <ImageWrapper
                  src={RecipeImage + data?.image}
                  height={83}
                  width={132}
                  alt="Feature"
                  className="max-w-[80px] lg:max-w-[132px]"
                />
              )}
            </Box>
            <Box className="flex gap-2 flex-col">
              <Text
                as="h2"
                className="text-2xl sm:text-lg md:text-2xl font-extrabold"
              >
                {data?.heading}
              </Text>
              <Text
                as="p"
                className="text-body max-w-full sm:max-w-[409px] lg:max-w-full"
              >
                {data?.description}
              </Text>
            </Box>
          </Box>
          <Box className="flex  mr-auto sm:ml-auto">
            <Button
              variant="outline"
              className="max-w-[126px] h-[40px]  !text-body font-normal  !rounded-[100px]"
              aria-label={data?.linkAreaLabel}
              target={data?.linktarget}
              asChild
            >
              <Link
                href={data?.link || "#"}
                className="whitespace-nowrap"
                target={data?.linktarget}
              >
                {data?.linktitle}
              </Link>
            </Button>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default ScenePlusCTA;
