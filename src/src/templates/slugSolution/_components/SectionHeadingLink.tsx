import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Button } from "@dxp-feed/ui";
import Link from "@/components/Link";
import { RenderHTML } from "@/helpers/ServerFuncytions";
 
const SectionHeadingLink = ({ props }: any) => {
  return (
    <Box as="div" className="pt-4 pb-4 lg:pb-8 lg:pt-6" {...(props.id ? { id: props.id } : {})}>
      <SiteContainer>
        <Box as="div" className="flex flex-col gap-4">
          {props?.heading && (
            <Box
              as="div"
              className={`[&>h1]:font-extrabold [&>h1]:font-sans md:[&>h1]:text-3xl [&>h1]:text-xl 3xs:[&>h1]:text-2xl [&>h2]:font-sans [&>h2]:font-extrabold md:[&>h2]:text-3xl [&>h2]:text-xl 3xs:[&>h2]:text-2xl ${props?.headingalignment}`}
            >
              <Text as="h2" className="">
                {RenderHTML(props?.heading)}
              </Text>
            </Box>
          )}
          {props?.description && (
            <Box
              as="div"
              className={`[&>h2]:font-extrabold [&>h2]:font-sans md:[&>h2]:text-3xl [&>h2]:mb-3 lg:[&>h2]:mb-2 [&>h2]:text-xl 3xs:[&>h2]:text-2xl [&>p]:text-body [&>p>a]:text-brandSecondary [&>p>a:hover]:no-underline [&>p>a]:underline [&>p]:mb-4 [&>p:last-child]:mb-0  ${props?.headingalignment}`}
            >
              {RenderHTML(props?.description)}
            </Box>
          )}
          {props?.ctatext && (
            <Box
              className={`flex 2xs:gap-4 gap-1  ${props?.headingalignment === "text-center" ? "justify-center" : ""}`}
            >
              <Button variant="primary" asChild>
                <Link
                  className={`font-normal py-[10px] text-[14px] text-brandWhite px-6`}
                  href={props?.ctalink || "#"}
                  aria-label={props?.ctaAriaLabel}
                  target={props?.ctatarget || "_self"}
                >
                  {props?.ctatext || "Default Title"}
                </Link>
              </Button>
            </Box>
          )}
        </Box>
      </SiteContainer>
    </Box>
  );
};
 
export default SectionHeadingLink;
 