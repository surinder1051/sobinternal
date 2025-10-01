// javascript-obfuscator:disable
import { ComponentType } from "react";
import dynamic from "next/dynamic";
 
const ScenePlusMap: Record<string, ComponentType<any>> = {
  columncontrol: dynamic(
    () => import("../components/ManageListSidebar")
  )
};
 
export default ScenePlusMap;