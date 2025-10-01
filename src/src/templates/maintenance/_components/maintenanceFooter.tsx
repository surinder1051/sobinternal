import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "next/link"; // Changed to direct next/link import
import React from "react";

const MaintenanceFooter = () => {
  const mediaLinks = process.env.NEXT_PUBLIC_SOCIAL_MEDIA_LINKS?.split(",");

  const socialIcons = [
    { href: mediaLinks?.[0], iconClass: "icon-facebook" },
    { href: mediaLinks?.[1], iconClass: "icon-twitter" },
    { href: mediaLinks?.[2], iconClass: "icon-instagram" },
    { href: mediaLinks?.[3], iconClass: "icon-pinterest" },
    { href: mediaLinks?.[4], iconClass: "icon-youtube" },
  ];

  return (
    <footer className="w-full bg-brandSecondary py-4 text-center">
      <SiteContainer>
        <Box className="flex justify-end items-center">
          <Text as="p" className="text-brandWhite text-body mr-2">
            Connect with us
          </Text>
          <Text as="ul" className="flex gap-2">
            {socialIcons.map((item, index) => (
              <Text as="li" key={index}>
                <Link
                  href={item.href ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  prefetch={false}
                >
                  <Text
                    as="span"
                    className={`demo-icon ${item.iconClass} text-body text-brandWhite`}
                  ></Text>
                </Link>
              </Text>
            ))}
          </Text>
        </Box>
      </SiteContainer>
    </footer>
  );
};

export default MaintenanceFooter;