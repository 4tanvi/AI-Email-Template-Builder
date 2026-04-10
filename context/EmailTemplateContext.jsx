import { createContext, useContext, useState } from "react";

export const EmailTemplateContext = createContext(null);

export function useEmailTemplate() {
  return useContext(EmailTemplateContext);
}
