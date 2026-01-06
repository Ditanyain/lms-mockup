"use client";

import { createContext, useContext } from "react";

export interface DevModeContextType {
  isDevMode: boolean;
  setDevMode: (value: boolean) => void;
}

export const DevModeContext = createContext<DevModeContextType | undefined>(
  undefined
);

export function useDevMode() {
  const context = useContext(DevModeContext);
  if (!context) {
    throw new Error("useDevMode must be used within DevModeProvider");
  }
  return context;
}
