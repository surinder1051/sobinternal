import React from "react";
import { SiteContainer } from "@/components/Container";
import PageWrapper from "./PageWrapper";
import { getComponentBySlug } from "./slugMap";
const Container = ({ props }: any) => {
  return (
    <SiteContainer className="max-w-[1140px] [&>div>div]:px-0 [&>div]:pt-0">
      <PageWrapper
        layout={props?.[":itemsOrder"]}
        props={props?.[":items"]}
        componentMap={getComponentBySlug}
      />
    </SiteContainer>
  );
};

export default Container;
