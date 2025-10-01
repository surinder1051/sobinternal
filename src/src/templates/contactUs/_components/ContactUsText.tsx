"use client";

import { Box } from "@dxp-feed/ui";
import { ITextComponent } from "@/utils/types/contactUs";
import parse from "html-react-parser";
interface IContactUsTextProps {
  textData: ITextComponent;
}

export default function ContactUsText({ textData }: IContactUsTextProps) {
  return (
    <>
      <Box className="[&_h1]:font-sans [&_h1]:text-2xl [&_h1]:font-extrabold [&_h2]:font-sans [&_h2]:text-2xl [&_h2]:font-extrabold [&_p]:text-body [&_p]:pt-4 [&_p]:pb-8">
        {parse(textData?.text || "")}
      </Box>
    </>
  );
}
