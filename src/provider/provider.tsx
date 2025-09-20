import React from "react";
import ReactQueryProvider from "./reactQuery";

export const Provider = async ({ children }: { children: React.ReactNode }) => {
  // console.log("session", session);
  return <ReactQueryProvider>{children}</ReactQueryProvider>;
};
