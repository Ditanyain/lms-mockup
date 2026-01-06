import { Code } from "lucide-react";
import { Button } from "./ui/button";
import { useDevMode } from "@/hooks/use-dev-mode";

const DevModeSwitcher = () => {
  const { isDevMode, setDevMode } = useDevMode();

  return (
    <Button
      onClick={() => setDevMode(!isDevMode)}
      variant={isDevMode ? "default" : "outline"}
      size="icon"
    >
      <Code />
    </Button>
  );
};

export { DevModeSwitcher };
