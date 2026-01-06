"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";
import {
  User,
  Moon,
  Sun,
  Type,
  Text,
  Accessibility,
  Maximize2,
  Columns2,
  Minus,
  Diff,
  Plus,
  ChevronsUpDown,
} from "lucide-react";

import { useUser } from "../hooks/use-user";
import { cn } from "@/lib/utils";

const UserSwitcher = () => {
  const { users, currentUserId, setCurrentUserId } = useUser();

  const getThemeIcon = (theme: "dark" | "light") => {
    return theme === "dark" ? (
      <Moon className="size-3" />
    ) : (
      <Sun className="size-3" />
    );
  };

  const getFontIcon = (font: "default" | "serif" | "open-dyslexic") => {
    switch (font) {
      case "default":
        return <Type className="size-3" />;
      case "serif":
        return <Text className="size-3" />;
      case "open-dyslexic":
        return <Accessibility className="size-3" />;
    }
  };

  const getLayoutIcon = (width: "fullWidth" | "mediumWidth") => {
    return width === "fullWidth" ? (
      <Maximize2 className="size-3" />
    ) : (
      <Columns2 className="size-3" />
    );
  };

  const getSizeIcon = (size: "small" | "medium" | "large") => {
    switch (size) {
      case "small":
        return <Minus className="size-3" />;
      case "medium":
        return <Diff className="size-3" />;
      case "large":
        return <Plus className="size-3" />;
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <User /> User {currentUserId} <ChevronsUpDown />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {users.map((user) => (
          <DropdownMenuItem
            key={user.id}
            onClick={() => setCurrentUserId(user.id)}
            className={cn(
              "flex items-center justify-between",
              user.id === currentUserId && "bg-accent font-medium"
            )}
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2">
                <User className="size-4" />
                <span>{user.name}</span>
              </div>
              <div className="flex gap-1 text-muted-foreground">
                {getThemeIcon(user.preferences.theme)}
                {getFontIcon(user.preferences.fontStyle)}
                {getLayoutIcon(user.preferences.layoutWidth)}
                {getSizeIcon(user.preferences.fontSize)}
              </div>
            </div>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        <div className="px-2 py-1.5 space-y-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Moon className="size-3" />
            <span>Dark</span>
            <Sun className="size-3 ml-2" />
            <span>Light</span>
          </div>

          <div className="flex items-center gap-2">
            <Type className="size-3" />
            <span>Default</span>
            <Text className="size-3 ml-2" />
            <span>Serif</span>
            <Accessibility className="size-3 ml-2" />
            <span>Dyslexic</span>
          </div>

          <div className="flex items-center gap-2">
            <Maximize2 className="size-3" />
            <span>Full width</span>
            <Columns2 className="size-3 ml-2" />
            <span>Medium width</span>
          </div>

          <div className="flex items-center gap-2">
            <Minus className="size-3" />
            <span>Small</span>
            <Diff className="size-3 ml-2" />
            <span>Medium</span>
            <Plus className="size-3 ml-2" />
            <span>Large</span>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export { UserSwitcher };
