import { createContext, useContext, useState } from "react";

export const SelectedElementContext = createContext(null);

export function useSelectedElement() {
  return useContext(SelectedElementContext);
}
