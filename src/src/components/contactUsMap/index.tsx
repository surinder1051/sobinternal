import { ComponentType } from "react";
import dynamic from "next/dynamic";
 
const ContactUsMap: Record<string, ComponentType<any>> = {
  "column-1": dynamic(
    () => import("../../templates/entertainingContactUs/_components/contactForm")
  ),
  "column-2": dynamic(
    () =>
      import("../../templates/entertainingContactUs/_components/sobeysCustomCare")
  ),
};
 
export default ContactUsMap;
 