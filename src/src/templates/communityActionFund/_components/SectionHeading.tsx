import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import { SiteContainer } from "@/components/Container";
import Link from "@/components/Link";
import { Separator } from "@dxp-feed/ui/Separator";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const SectionHeading = ({ props }: any) => {
  return (
    <SiteContainer className="xl:pt-12 pt-6 [&>ul]:list-inside [&>ul]:list-disc">
      <Box as="div" className="flex text-left flex-col">
        {props?.heading && (
          <Text as="h2" className="2xs:text-2xl text-xl font-sans mb-4">
            {props?.heading}
          </Text>
        )}
        <Box
          as="div"
          className="[&>p]:text-body [&>ul>li]:text-body [&>p]:mb-4  empty:[&>p]:hidden [&>ul]:list-outside  [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-4 [&>a]:text-brandSecondary [&>a:hover]:underline"
        >{RenderHTML(props?.description)}</Box>
        {props?.ctalink && (
          <Box className="[&>a]:py-[10px] [&>a]:px-[24px]">
            <Button
              variant="primary"
              className="max-w-max inline-flex font-normal text-[14px]"
              asChild
            >
              <Link
                href={props?.ctalink}
                target={props?.ctatarget || "_self"}
                aria-label={props?.ctatext}
              >
                {props?.ctatext}
              </Link>
            </Button>
          </Box>
        )}
      </Box>
      <Separator className="border-grey350 lgs:my-12 my-6" />
    </SiteContainer>
  );
};

export default SectionHeading;
