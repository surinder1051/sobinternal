import ImageWrapper from "@/components/ImageWrapper";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { Columns } from "@dxp-feed/ui/Columns";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const OfferCard = (props: any) => {
  const item = props?.props?.[":items"];
  const data = item?.[props?.props?.[":itemsOrder"]];
  return (
    <Columns className="col-12 col-md-6 flex">
      <Box className="pb-6 flex flex-col gap-6 items-center justify-center h-full w-full">
        <Box className="bg-brandBlack text-brandWhite p-6 lg:py-6 lg:px-12 rounded-xl flex flex-col sm:flex-row items-start md:items-center gap-6 w-full flex-1 h-full">
          {data?.image && (
            <Box className="flex items-center">
              <ImageWrapper
                src={AemHost + data?.image}
                height={168}
                width={172}
                className="max-w-[80px] lg:max-w-[100px] 2lg:max-w-[172px]"
                alt="Feature"
              />
            </Box>
          )}
          <Box className="flex-1 flex flex-col gap-2">
            <Text
              as="h2"
              className="font-extrabold text-2xl uppercase leading-7"
            >
              <Text
                as="span"
                className=""
              >{RenderHTML(data?.heading)}</Text>
            </Text>

            <Text as="p"
             className="text-body max-w-[430px] [&>p>a]:underline  [&>p>a:hover]:no-underline  [&>p>a]:text-brandWhite">
              {RenderHTML(data?.description)}
            </Text>
          </Box>
        </Box>
      </Box>
    </Columns>
  );
};
export default OfferCard;
