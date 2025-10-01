import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Image from "next/image";
import { SiteContainer } from "@/components/Container";
const logos = [
  { id: 1, src: "/proudly-canadian/logo-01.png", alt: "So Local", title: "So Local" },
  { id: 2, src: "/proudly-canadian/logo-02.png", alt: "Nova Scotia Loyal", title: "Nova Scotia Loyal" },
  { id: 3, src: "/proudly-canadian/logo-03.png", alt: "Foodland Ontario", title: "Foodland Ontario" },
  { id: 4, src: "/proudly-canadian/logo-04.png", alt: "Manitoba Made", title: "Manitoba Made" },
  { id: 5, src: "/proudly-canadian/logo-05.png", alt: "Alberta", title: "Alberta" },
];

const ProudlyLogos = () => {
  return (
    <Box as="div" className="pt-6 lgs:pt-12">
    <SiteContainer>
      <Text as="h2" className="text-center text-2xl font-extrabold font-sans  mb-6 md:mb-4 lgs:mb-6">
        Other Logos to look for
      </Text>

      <Box className="flex flex-wrap justify-center gap-6">
        {logos.map((logo) => (
          <Box as="div"
            key={logo.id}
            className="flex  lg:max-w-[calc(20%-20px)] md:max-w-[calc(50%-20px)] mx-auto  w-full  items-center justify-center flex-col  text-center border border-[#e5e5e5] rounded-lg p-4"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={269}
              height={182}
              className="object-contain mb-3"
            />
            <Text as="p" className="text-base  font-bold text-brandBlack">
              {logo.title}
            </Text>
          </Box>
        ))}
      </Box>
      </SiteContainer>
    </Box>
  
  );
};

export default ProudlyLogos;
