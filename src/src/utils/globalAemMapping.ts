import { ComponentType } from "react";
import dynamic from "next/dynamic";

// Define dynamic imports for components
const SectionTitle = dynamic(
  () => import("@/templates/home/_components/Content/SectionTitle")
);

const CarousalComponent = dynamic(
  () => import("@/templates/slider/emblaMainSlider")
);

const PlaceholderComponent = dynamic(
  () => import("@/templates/slider/emblaShopSlider")
);
const OffersCarousal = dynamic(
  () => import("@/templates/home/_components/Content/OffersCarousal")
);

// Function to map AEM slugs dynamically
const getComponentForSlug = (slug: string): ComponentType<any> => {
  if (slug.includes("sectionheadinglink")) {
    return SectionTitle;
  }
  if (slug.includes("carousel")) {
    return PlaceholderComponent;
  }
  if (slug === "Mass Offer PlaceHolder") {
    return CarousalComponent;
  }

  if (slug === "Personalized Offers") {
    return OffersCarousal;
  }

  return OffersCarousal;
};

// Generate component mapping dynamically
export const componentMap: Record<string, ComponentType<any>> = {
  carousel: CarousalComponent,
  sectionheadinglink: SectionTitle,
  placeholder: PlaceholderComponent,
};
