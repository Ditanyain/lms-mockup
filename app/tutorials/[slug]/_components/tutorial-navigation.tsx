import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TutorialMeta } from "@/hooks/use-tutorials-list";

interface TutorialNavigationProps {
  prevTutorial: TutorialMeta | null;
  nextTutorial: TutorialMeta | null;
}

const TutorialNavigation = ({
  prevTutorial,
  nextTutorial,
}: TutorialNavigationProps) => {
  return (
    <div className="flex items-center justify-between pt-12">
      <div className="flex-1">
        {prevTutorial && (
          <Link
            href={`/tutorials/${prevTutorial.id}`}
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <div className="text-left">
              <div className="text-xs text-muted-foreground">Previous</div>
              <div className="text-sm text-foreground">
                {prevTutorial.title}
              </div>
            </div>
          </Link>
        )}
      </div>

      <div className="flex-1 flex justify-end">
        {nextTutorial && (
          <Link
            href={`/tutorials/${nextTutorial.id}`}
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Next</div>
              <div className="text-sm text-foreground">
                {nextTutorial.title}
              </div>
            </div>
            <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
    </div>
  );
};

export { TutorialNavigation };
