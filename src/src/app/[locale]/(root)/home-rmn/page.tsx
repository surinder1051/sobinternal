"use client";
import Loader from "@/components/Loader";
import RmnContent from "@/templates/home/RmnContent";
import { Suspense } from "react";

export default function Rmn() {
  return (
    <Suspense
      fallback={
        <Loader className="flex fixed z-[1020] top-0 w-full h-full overflow-hidden items-center bg-[#4C4C4C80]/[.5]" />
      }
    >
      <RmnContent />
    </Suspense>
  );
}
