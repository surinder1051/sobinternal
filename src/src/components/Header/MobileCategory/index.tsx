import React from "react";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";

export default function MobileCategory() {
  return (
    <SiteContainer>
      <ul className="m-0 p-0 list-none flex items-center justify-between text-center">
        <li>
          <Link
            href="/flyer"
            aria-label="View latest Flyers"
            className="popins"
            prefetch={false}
          >
            <span
              className="icon-flyer text-brandBlack text-[16px]"
            ></span>
            <span
              className="text-brandSecondary text-[12px] font-bold leading-normal mt-1 mb-0 block"
            >
              Flyers
            </span>
          </Link>
        </li>
        <li>
          <Link
            href="/offers"
            aria-label="Browse current Offers"
            className="popins"
            prefetch={false}
          >
            <span className="icon-tag text-brandBlack text-[16px]"></span>
            <span
              className="text-brandSecondary text-[12px] font-[700] leading-normal mt-[4px] mb-0 block"
            >
              Offers
            </span>
          </Link>
        </li>
        <li>
          <Link href="/recipes" aria-label="Explore Recipes" className="popins" prefetch={false}>
            <span
              className="icon-spoons text-brandBlack text-[16px]"
            ></span>
            <span
              className="text-brandSecondary text-[12px] font-[700] leading-normal mt-[4px] mb-0 block"
            >
              Recipes
            </span>
          </Link>
        </li>
        <li>
          <Link
            href="/store-locator"
            aria-label="Find a nearby Store"
            className="popins"
            prefetch={false}
          >
            <span
              className="icon-store text-brandBlack text-[16px]"
            ></span>
            <span
              className="text-brandSecondary text-[12px] font-[700] leading-normal mt-[4px] mb-0 block"
            >
              Stores
            </span>
          </Link>
        </li>
      </ul>
    </SiteContainer>
  );
}