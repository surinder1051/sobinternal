import Maintenance from "@/templates/maintenance";
import { webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Maintainance | Sobeys Inc.",
  description: "Our site is currently under maintenance.",
  alternates: {
    canonical: `${webBaseUrl}/maintenance`,
  },
};

export default function MaintenancePage() {
  return <Maintenance />;
}
