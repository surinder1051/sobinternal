import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
  CardHeader,
} from "@dxp-feed/ui/Card";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Separator } from "@dxp-feed/ui/Separator";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const SterlingCards = ({ props }: any) => {
  return (
    <Box as="div">
      <SiteContainer className="w-full mx-auto">
        <Box className="grid gap-6 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-3">
          {props?.multicards?.map((card: any, index: any) => (
            <Card
              key={index + "w"}
              className="!rounded-xl h-full border border-neutral100 shadow-md"
            >
              <CardHeader className="!p-0 !border-[0px] relative">
                <Box as="div" className="flex items-center justify-center">
                  {card?.image && (
                    <ImageWrapper
                      src={AemHost + card?.image}
                      width={464}
                      height={218}
                      className="w-full  object-cover lg:h-[218px] md:h-[168px] xs:h-[242px] h-[200px]"
                      alt={card?.imagealt ?? ""}
                    />
                  )}
                </Box>
              </CardHeader>
              <CardContent className="p-4 lgs:p-6">
                {card?.heading && (
                  <CardTitle className="text-brandBlack text-xl  mb-1 lgs:mb-4 font-sans font-normal">
                    {card?.heading}
                  </CardTitle>
                )}

                <Box
                  as="div"
                  className="[&>p>a]:text-brandSecondary [&>p]:text-grey900  [&>p]:text-body [&>p:last-child]:mb-0 [&>p]:mb-6 [&>p>a]:font-extrabold [&>p>a]:underline  [&>p>a:hover]:no-underline"
                >
                  {RenderHTML(card?.description)}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default SterlingCards;
