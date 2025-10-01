import React from 'react';
import { Box } from '@dxp-feed/ui/Box';
import FooterMenu from './FooterMenu';
import Social from './Social';
import { fetchHeaderFooterData } from '@/services/aem';
import { AEM_DATA_PATH } from '@/utils/constant';
import SalesforceLiveChat from './LiveChat';

export default async function Footer() {
  const footerData = (await fetchHeaderFooterData(AEM_DATA_PATH.FOOTER_DATA))?.data?.footer;
  console.log(footerData)
  return (
    <Box as="footer" className={`bg-brandWhite mt-auto min-h-[300px]`}>
      <Social footerData={footerData} />
      <FooterMenu footerData={footerData} />
      <SalesforceLiveChat />
    </Box>
  );
}
