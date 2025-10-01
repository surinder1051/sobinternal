"use client";

import { NextStepProvider } from "nextstepjs";

export const GuideProvider = ({ children }: { children: React.ReactNode }) => {
  return <NextStepProvider>{children}</NextStepProvider>;
};
