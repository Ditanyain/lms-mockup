"use client";

import { DevModeProvider } from "@/providers/dev-mode-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { UserProvider } from "@/providers/user-provider";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <UserProvider>
      <ThemeProvider>
        <DevModeProvider>{children}</DevModeProvider>
      </ThemeProvider>
    </UserProvider>
  );
};

export default Providers;
