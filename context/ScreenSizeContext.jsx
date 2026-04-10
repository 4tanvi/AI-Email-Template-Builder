import { createContext, useContext, useState } from "react";

export const ScreenSizeContext = createContext(null);

export function useScreenSize() {
  return useContext(ScreenSizeContext);
}
