import { createContext, useContext, useState } from "react";

export const DragDropLayoutElement = createContext(null);

export function useDragElementLayout() {
  return useContext(DragDropLayouElement);
}
