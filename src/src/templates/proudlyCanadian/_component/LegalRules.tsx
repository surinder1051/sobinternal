import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";

const LegalRules = () => {
  return (
    <Box as="div" className="py-6 lgs:py-12">
      <SiteContainer>
        <Box
          as="div"
          className="flex justify-center items-center  flex-col"
        >
          <Box
            as="div"
            className="w-full  mx-auto px-0 lgs:px-11 xl:px-0 [&>h1]:font-extrabold 
  [&>h1]:font-sans md:[&>h1]:text-3xl [&>h1]:text-2xl [&>h1]:text-center [&>h1]:m-auto [&>h1]:mb-4 lgs:[&>h1]:mb-8"
          >
            <Text as="h1">
            Legal
            </Text>
          </Box>

          <Box
            as="div"
            className="[&>p]:text-body [&>p]:text-brandBlack mb-5 w-full">
            <Text as="p">
            A product can be labelled <strong>“Made in Canada” 
                </strong>if:
            </Text>
            <Text as="p">
            At least 51 per cent (%) of the total direct costs of production (including manufacturing, labour, and materials) occur in Canada.
            </Text>
            <Text as="p">
            This claim is accompanied by a qualifier that clarifies the origin of imported ingredients, such as “Made in Canada with imported ingredients” or “Made in Canada with domestic and imported ingredients.”
            </Text>
          </Box>
          
          <Box
            as="div"
            className="[&>p]:text-body [&>p]:text-brandBlack mb-5 w-full">
            <Text as="p">
            A product can be labelled “Product of Canada” if:
            </Text>
            <Text as="p">
            At least <strong> 98 per cent (%) of the total direct</strong> costs of production and manufacturing are incurred in Canada.
            </Text>
            <Text as="p">
            All or nearly all ingredients, processing, and labour are sourced from Canada.
            </Text>
          </Box>
          <Box
            as="div"
            className="[&>p]:text-body [&>p]:text-brandBlack w-full">
            <Text as="p">
            Food: The last substantial transformation of the product occurred in Canada, and must include an applicable qualifying statement on label: “from domestic and imported ingredients” or “from imported ingredients” or “from imported and domestic ingredients”.
            </Text>
          </Box>
          <Box as="div"  className="[&>p]:text-body [&>p]:text-brandBlack w-full">
            <Text as="p">
            Non-Food: The last substantial transformation of the product occurred in Canada with min. 51 percent (%) of total direct costs of making the product were incurred in Canada, and must include an applicable qualifying statement on label: “from domestic and imported ingredients” or “from imported ingredients” or “from imported and domestic ingredients”.
            </Text>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default LegalRules;
