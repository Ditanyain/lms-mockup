"use client";

import { useEffect, useState, type ReactNode } from "react";
import { UserContext } from "@/hooks/use-user";
import { USERS } from "@/lib/users";

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("currentUserId") || "1";
    }
    return "1";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("currentUserId", currentUserId);
    }
  }, [currentUserId]);

  const currentUser = USERS.find((user) => user.id === currentUserId);

  return (
    <UserContext.Provider
      value={{
        currentUser,
        currentUserId,
        setCurrentUserId,
        users: USERS,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
