"use client";

import { createContext, useContext } from "react";
import { type User } from "@/lib/users";

export interface UserContextType {
  currentUser: User | undefined;
  currentUserId: string;
  setCurrentUserId: (id: string) => void;
  users: User[];
}

export const UserContext = createContext<UserContextType | undefined>(
  undefined
);

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
