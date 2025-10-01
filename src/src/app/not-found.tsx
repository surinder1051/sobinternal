import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { Text } from "@dxp-feed/ui/Text";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | Sobeys Inc.",
  description: "Sorry, the page you’re looking for doesn’t exist.",
};
const links = [
  { href: "/", label: "Go to Homepage", aria: "Go to Homepage" },
  { href: "/flyer", label: "View Weekly Flyer", aria: "View Weekly Flyer" },
  {
    href: "/store-locator",
    label: "Find Your Local Store",
    aria: "Find Your Local Store",
  },
];

export default function NotFound() {
  return (
    <SiteContainer className="py-6 2md:py-12">
      <Box as="div" className="flex flex-col items-center text-center">
        <Box className="mt-[-30px]">
          <ImageWrapper
            src="/error.png"
            alt="Error illustration"
            height={300}
            width={400}
            className="mb-[-50px]"
          />
        </Box>

        <Box className="flex flex-col gap-4 items-center mb-8 w-full">
          <Text
            as="h1"
            className="font-sans mt-8 text-2xl md:text-3xl text-brandBlack"
          >
            The content you are looking for is{" "}
            <Text as="span" className="inline xs:block lg:inline">
              no longer available.
            </Text>
          </Text>
          <Text as="p" className="font-normal text-base">
            Sorry, we can’t find the page you’re looking for.
          </Text>
        </Box>

        <Box className="flex flex-col md:flex-row gap-4 w-full items-center justify-center">
          {links.map(({ href, label, aria }) => (
            <Button
              key={href}
              variant="primary"
              className="font-normal !text-body py-2.5 px-6 w-full md:w-auto"
              asChild
            >
              <Link
                href={href}
                aria-label={aria}
                className="w-full md:w-auto text-center px-6"
              >
                {label}
              </Link>
            </Button>
          ))}
        </Box>
      </Box>
    </SiteContainer>
  );
}
