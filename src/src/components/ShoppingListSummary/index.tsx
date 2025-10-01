import React, { Children } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@dxp-feed/ui/Card";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { Button } from "@dxp-feed/ui/Button"; 
import Image from 'next/image';
import { Box } from "@dxp-feed/ui/Box";
interface CommonProps {
  className?: string;
  children?: React.ReactNode;
  title?:string
}
interface ShoppingListSummaryProps {
  className?: string;
  title: string;
  summaryData: {
    items: number | string;
    subtotal: string;
    gst: string;
    vat: string;
    total: string;
  };
  footerLink: {
    href: string;
    text: string;
  };
}
interface VoilaBannerProps extends CommonProps {}
// ShoppingListSummary Component
export const ShoppingListSummary: React.FC<ShoppingListSummaryProps> = ({
  className,
  title,
  summaryData,
  footerLink,
}) => {
  const { items, subtotal, gst, vat, total } = summaryData;

  return (
    <Card className={`${className} p-4 !shadow-cardShadow`}>
      <CardHeader className="p-0 border-0">
        <CardTitle className="!text-body text-brandBlack font-bold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-0 pb-0">
          <Box as="div" className="flex justify-between items-center text-gray-700 mb-4">
            <Box as="span" className="!text-body text-brandBlack font-bold">{`${items} items`}</Box>
            <Box as="span" className="!text-body text-brandBlack font-bold">CA$ {subtotal}</Box>
          </Box>
          <Box as="hr" className="border-t border-grey350 mb-4" />
          <Box as="div" className="space-y-2 ">
            <Box as="div" className="flex justify-between">
              <Box as="span" className="!text-body text-brandBlack font-bold">Subtotal</Box>
              <Box as="span" className="text-body font-normal text-brandBlack">CA$ {subtotal}</Box>
            </Box>
            <Box as="div" className="flex justify-between">
              <Box as="span" className="!text-body text-brandBlack font-bold">GST 5%</Box>
              <Box as="span" className="text-body  font-normal text-brandBlack">{gst}</Box>
            </Box>
            <Box as="div" className="flex justify-between">
              <Box as="span" className="!text-body text-brandBlack font-bold">VAT 0%</Box>
              <Box as="span" className="text-body font-normal text-brandBlack">{vat}</Box>
            </Box>
          </Box>
          <Box as="hr" className="border-t border-grey350 my-4" />
          <Box as="div" className="flex justify-between items-center mb-4">
            <Box as="span" className="text-body text-brandBlack font-bold">Total</Box>
            <Box as="span" className="text-body text-brandBlack font-bold">{total}</Box>
          </Box>
          <Text as="p" className="text-body text-grey450">
            Prices are subject to change based on the time and location of purchase.
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </Text>
      </CardContent>
      <CardFooter className="border-0 py-3">
        <Link href={footerLink.href} className="text-center w-full inline-block text-body text-brandSecondary font-bold">
          {footerLink.text}
        </Link>
      </CardFooter>
    </Card>
  );
};

// VoilaBanner Component
export const VoilaBanner: React.FC<VoilaBannerProps> = ({ className,children }) => {
  return (
    <Card className={`${className} !shadow-cardShadow`}>
       <CardContent  className="p-0">
          {children}
      </CardContent>
    </Card>
  );
};



// SceneC ard Component
export const SceneCard: React.FC<CommonProps> = ({ className,children }) => {
  return (
    <Card className={`${className} !shadow-cardShadow`}>
      <CardContent className="p-0">
        {children}
      </CardContent>
    </Card>
  );
};
