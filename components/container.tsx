"use client";
import { useUser } from "@/hooks/use-user";

const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { currentUser } = useUser();

  return (
    <div
      className={`mx-auto px-4 ${
        currentUser?.preferences.layoutWidth === "fullWidth"
          ? "max-w-4xl"
          : "max-w-2xl"
      } ${className}`}
    >
      {children}
    </div>
  );
};

export { Container };
