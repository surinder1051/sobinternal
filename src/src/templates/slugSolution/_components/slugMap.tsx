// javascript-obfuscator:disable
import dynamic from "next/dynamic";

// Dynamically import components
const SectionHeadingLink = dynamic(() => import("./SectionHeadingLink"), {
  ssr: true,
});
const Image = dynamic(() => import("./Image"), { ssr: true });
const FeaturedProducts = dynamic(
  () => import("../../common/FeaturedProductListing"),
  {
    ssr: true,
  }
);
const Text = dynamic(() => import("./Text"), { ssr: true });
const Spacebar = dynamic(() => import("./Spacebar"), { ssr: true });
const Banner = dynamic(() => import("./Banner"), { ssr: true });
const CustomerCare = dynamic(() => import("./CustomerCare"), {
  ssr: true,
});
const RecipesArticleForYou = dynamic(() => import("./RecipeArticle"), {
  ssr: true,
});
const Separator = dynamic(() => import("./Separator"), {
  ssr: true,
});
const Multicards = dynamic(() => import("./ProudlyCards"), {
  ssr: true,
});
const ColumnControl = dynamic(() => import("./columnControl"), {
  ssr: true,
});
const Container = dynamic(() => import("./Container"), {
  ssr: true,
});
const Accordion = dynamic(() => import("./Accordian"), {
  ssr: true,
});
const Column = dynamic(() => import("./Column"), {
  ssr: true,
});
const singlevideo = dynamic(() => import("./Videos"), {
  ssr: true,
});
const globalmarketdetails = dynamic(() => import("./Cards"), {
  ssr: true,
});
const nhlscoredescription = dynamic(() => import("./MultipleColumnWithImage"), {
  ssr: true,
});

// Export a resolver function
export function getComponentBySlug(slug: string) {
  if (slug.startsWith("sectionheadinglink")) {
    return SectionHeadingLink;
  }
  if (slug.startsWith("banner")) {
    return Banner;
  }
  if (slug.startsWith("text")) {
    return Text;
  }
  if (slug.startsWith("spacebar")) {
    return Spacebar;
  }
  if (slug.startsWith("featuredproducts")) {
    return FeaturedProducts;
  }
  if (slug.startsWith("image")) {
    return Image;
  }
  if (slug.startsWith("recipesforyou")) {
    return RecipesArticleForYou;
  }
  if (slug.startsWith("spacebar")) {
    return Spacebar;
  }
  if (slug.startsWith("separator")) {
    return Separator;
  }
  if (slug.startsWith("customercare")) {
    return CustomerCare;
  }
  if (slug.startsWith("multibscards")) {
    return Multicards;
  }
  if (slug.startsWith("columncontrol")) {
    return ColumnControl;
  }
  if (slug.startsWith("container")) {
    return Container;
  }
  if (slug.startsWith("accordion")) {
    return Accordion;
  }
  if (slug.startsWith("column")) {
    return Column;
  }
  if (slug.startsWith("singlevideo")) {
    return singlevideo;
  }
  if (slug.startsWith("globalmarketdetails")) {
    return globalmarketdetails;
  }
  if (slug.startsWith("nhlscoredescription")) {
    return nhlscoredescription;
  }

  return null;
}
