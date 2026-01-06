export interface UserPreferences {
  layoutWidth: "fullWidth" | "mediumWidth";
  fontStyle: "default" | "serif" | "open-dyslexic";
  theme: "dark" | "light";
  fontSize: "small" | "medium" | "large";
}

export interface User {
  id: string;
  name: string;
  preferences: UserPreferences;
}

export const USERS: User[] = [
  {
    id: "1",
    name: "User 1",
    preferences: {
      layoutWidth: "fullWidth",
      fontStyle: "default",
      theme: "dark",
      fontSize: "medium",
    },
  },
  {
    id: "2",
    name: "User 2",
    preferences: {
      layoutWidth: "fullWidth",
      fontStyle: "serif",
      theme: "light",
      fontSize: "large",
    },
  },
  {
    id: "3",
    name: "User 3",
    preferences: {
      layoutWidth: "fullWidth",
      fontStyle: "open-dyslexic",
      theme: "dark",
      fontSize: "large",
    },
  },
  {
    id: "4",
    name: "User 4",
    preferences: {
      layoutWidth: "mediumWidth",
      fontStyle: "default",
      theme: "light",
      fontSize: "small",
    },
  },
  {
    id: "5",
    name: "User 5",
    preferences: {
      layoutWidth: "mediumWidth",
      fontStyle: "serif",
      theme: "dark",
      fontSize: "medium",
    },
  },
  {
    id: "6",
    name: "User 6",
    preferences: {
      layoutWidth: "mediumWidth",
      fontStyle: "open-dyslexic",
      theme: "light",
      fontSize: "large",
    },
  },
];
