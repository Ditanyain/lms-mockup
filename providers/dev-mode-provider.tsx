"use client";

import { useEffect, useState, type ReactNode } from "react";
import { DevModeContext } from "@/hooks/use-dev-mode";

export function DevModeProvider({ children }: { children: ReactNode }) {
  const [isDevMode, setIsDevMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("devMode") === "true";
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("devMode", String(isDevMode));
    }
  }, [isDevMode]);

  return (
    <DevModeContext.Provider value={{ isDevMode, setDevMode: setIsDevMode }}>
      {children}
    </DevModeContext.Provider>
  );
}
