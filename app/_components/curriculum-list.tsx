import { getTutorialsList } from "@/hooks/use-tutorials-list";
import Link from "next/link";

const CurriculumList = async () => {
  const tutorials = await getTutorialsList();

  return (
    <section id="curriculum" className="py-16 md:py-24">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-center md:text-left">
          Kurikulum Pembelajaran
        </h2>
        <p className="text-muted-foreground mt-4 text-center md:text-left">
          Daftar tutorial yang akan Anda pelajari dalam kursus ini.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tutorials.map((tutorial) => (
          <Link
            key={tutorial.id}
            href={`/tutorials/${tutorial.id}`}
            className="group relative rounded-lg border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
          >
            <div className="flex flex-col space-y-2">
              <span className="text-xs font-medium text-muted-foreground group-hover:text-primary">
                Tutorial {tutorial.id}
              </span>
              <h3 className="font-semibold tracking-tight text-lg group-hover:underline decoration-primary underline-offset-4">
                {tutorial.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export { CurriculumList };
