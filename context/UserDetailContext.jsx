"use client";
import { createContext, useContext, useState } from "react";

export const UserDetailContext = createContext(null);

export function useUserDetail() {
  return useContext(UserDetailContext);
}
