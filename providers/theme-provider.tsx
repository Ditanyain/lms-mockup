"use client";

import { useEffect, type ReactNode } from "react";
import { useUser } from "@/hooks/use-user";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { currentUser } = useUser();

  useEffect(() => {
    if (currentUser?.preferences.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [currentUser?.preferences.theme]);

  useEffect(() => {
    const fontStyle = currentUser?.preferences.fontStyle;
    console.log("Font style changing to:", fontStyle);

    if (fontStyle === "serif") {
      document.body.style.fontFamily = "Georgia, serif";
    } else if (fontStyle === "open-dyslexic") {
      document.body.style.fontFamily = '"OpenDyslexic", sans-serif';
    } else {
      document.body.style.fontFamily = "var(--font-inter), Inter, sans-serif";
    }
  }, [currentUser?.preferences.fontStyle]);

  useEffect(() => {
    const fontSize = currentUser?.preferences.fontSize;
    console.log("Font size changing to:", fontSize);

    if (fontSize === "small") {
      document.body.style.fontSize = "14px";
    } else if (fontSize === "large") {
      document.body.style.fontSize = "18px";
    } else {
      document.body.style.fontSize = "16px";
    }
  }, [currentUser?.preferences.fontSize]);

  return <>{children}</>;
}
