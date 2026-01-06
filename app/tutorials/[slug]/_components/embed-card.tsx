"use client";

import { useState, useEffect } from "react";
import { useDevMode } from "@/hooks/use-dev-mode";
import { useUser } from "@/hooks/use-user";

const DEFAULT_TEMPLATE =
  '<iframe src="https://open.ditanyain.web.id/embed?tutorial_id={tutorialId}&user_id={userId}" width="100%" height="600"></iframe>';

export function EmbedCard({ tutorialId }: { tutorialId: string }) {
  const { isDevMode } = useDevMode();
  const { currentUserId } = useUser();
  const [template, setTemplate] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("custom_embed_template") || DEFAULT_TEMPLATE;
    }
    return DEFAULT_TEMPLATE;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("custom_embed_template", template);
    }
  }, [template]);

  const markup = template
    .replace(/{tutorialId}/g, tutorialId)
    .replace(/{userId}/g, currentUserId || "1");

  return (
    <div>
      {isDevMode && (
        <div className="w-full rounded-lg border p-4 shadow-sm animate-in fade-in slide-in-from-top-2 bg-muted">
          <div className="mb-2 space-y-1">
            <label className="text-sm font-medium leading-none flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Developer Mode: Configure Embed
            </label>
            <p className="text-xs text-muted-foreground">
              This form is visible because Developer Mode is enabled in the
              navbar.
            </p>
          </div>
          <textarea
            value={template}
            onChange={(e) => setTemplate(e.target.value)}
            className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            placeholder="Enter iframe code here..."
          />
          <p className="text-xs text-muted-foreground pt-2">
            Variables: <code>{`{tutorialId}`}</code>, <code>{`{userId}`}</code>
          </p>
        </div>
      )}

      {!isDevMode && (
        <div
          className="overflow-hidden rounded-md bg-muted/20 border min-h-[100px]"
          dangerouslySetInnerHTML={{ __html: markup }}
        />
      )}
    </div>
  );
}
