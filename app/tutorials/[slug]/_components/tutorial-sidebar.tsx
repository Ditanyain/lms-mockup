"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { TutorialMeta } from "@/hooks/use-tutorials-list";

interface TutorialSidebarProps {
  tutorials: TutorialMeta[];
}

const TutorialSidebar = ({ tutorials }: TutorialSidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const params = useParams();
  const currentSlug = params?.slug as string | undefined;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-1/2 right-0 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-l-lg bg-primary text-primary-foreground shadow-lg transition-transform hover:bg-primary/90"
        aria-label="Toggle Tutorial Menu"
      >
        <Menu size={24} />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 right-0 z-50 w-80 transform bg-background shadow-xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-semibold">Tutorials</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 hover:bg-muted"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <nav className="flex flex-col space-y-2">
              {tutorials.map((tutorial) => (
                <Link
                  key={tutorial.id}
                  href={`/tutorials/${tutorial.id}`}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-md p-3 text-sm transition-colors hover:bg-muted ${
                    currentSlug === tutorial.id
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-mono opacity-70">
                      {tutorial.id}.
                    </span>
                    <span>{tutorial.title}</span>
                  </div>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};

export { TutorialSidebar };
