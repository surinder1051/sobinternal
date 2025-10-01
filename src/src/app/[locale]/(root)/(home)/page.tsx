import { fetchContainerData } from "@/services/aem";
import HomePage from "@/templates/home";
import getMessage, {
  aemHomeRecipes,
  aemProduct,
} from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import type { Metadata } from "next";
import { headers } from "next/headers";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export const metadata: Metadata = {
  title: `Canada's Family Grocery Store | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Check our flyer for weekly deals and personalized offers. Also find recipes, cooking videos, how-to guides, kitchen tips, meal ideas, and so much more!`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}`,
  },
  openGraph: {
    title: "Sobeys – Weekly Deals, Recipes, and Personalized Offers",
    description:
      "Check our flyer for weekly deals and personalized offers. Also find recipes, cooking videos, how-to guides, kitchen tips, meal ideas, and so much more!",
    url: "https://www.sobeys.com/",
    siteName: "Sobeys",
    images: [
      {
        url: "https://aem.sobeys.com/content/dam/empire/sobeys/assets/homepage/SoCanadian_desktop.jpg",
        width: 1200,
        height: 630,
        alt: "Sobeys homepage preview image",
      },
    ],
    locale: "en_CA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sobeys – Weekly Deals, Recipes, and Personalized Offers",
    description:
      "Check our flyer for weekly deals and personalized offers. Also find recipes, cooking videos, how-to guides, kitchen tips, meal ideas, and so much more!",
    images: [
      {
        url: "https://aem.sobeys.com/content/dam/empire/sobeys/assets/homepage/SoCanadian_desktop.jpg",
        width: 1200,
        height: 630,
        alt: "Sobeys homepage preview image",
      },
    ],
    site: "@sobeys",
    creator: "@sobeys",
  },
};

export default async function Home({ searchParams }: any) {
  const [serverRecipes, productFilters, containerData] = await Promise.all([
    getMessage(),
    aemProduct(),
    fetchContainerData(),
  ]);

  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  if (userAgent.includes("HeadlessChrome")) {
    return <></>;
  }

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Homepage",
            item: "https://www.sobeys.com/",
          },
        ],
      },
      {
        "@type": "WebSite",
        name: "Sobeys",
        url: "https://www.sobeys.com/",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://www.sobeys.com/?query={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        name: "Sobeys",
        url: "https://www.sobeys.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://aem.sobeys.com//content/dam/empire/sobeys/assets/logo/sobeys.svg",
        },
        sameAs: [
          "https://www.facebook.com/Sobeys",
          "https://x.com/sobeys",
          "https://instagram.com/sobeys",
          "https://pinterest.com/sobeys/",
          "http://youtube.com/sobeys",
        ],
      },
      {
        "@type": "WebPage",
        "@id": "https://www.sobeys.com/#homepage",
        url: "https://www.sobeys.com/",
        name: "Sobeys Homepage",
        hasPart: [
          {
            "@type": "WebPage",
            name: "Flyer",
            url: "https://www.sobeys.com/flyer",
          },
          {
            "@type": "WebPage",
            name: "Recipes",
            url: "https://www.sobeys.com/recipes",
          },
          {
            "@type": "WebPage",
            name: "Videos",
            url: "https://www.sobeys.com/videos",
          },
          {
            "@type": "WebPage",
            name: "Articles",
            url: "https://www.sobeys.com/articles",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <HomePage
        aemData={{ serverRecipes, productFilters, containerData }}
        searchParams={await searchParams}
      />
    </>
  );
}
