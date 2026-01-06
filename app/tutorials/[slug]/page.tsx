import fs from "fs/promises";
import path from "path";
import { notFound } from "next/navigation";
import { Mdx } from "./_components/mdx";
import { getTutorialsList } from "@/hooks/use-tutorials-list";
import { TutorialNavigation } from "./_components/tutorial-navigation";
import { TutorialSidebar } from "./_components/tutorial-sidebar";
import { EmbedCard } from "./_components/embed-card";

const TUTORIALS_DIR = path.join(process.cwd(), "tutorials");

async function getTutorialContent(slug: string) {
  const filePath = path.join(TUTORIALS_DIR, `${slug}.mdx`);

  try {
    const content = await fs.readFile(filePath, "utf-8");

    const matchTitle = /^#\s+(.+)$/m.exec(content);
    const title = matchTitle?.[1] ?? `Tutorial ${slug}`;

    return { content, title };
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  const tutorials = await getTutorialsList();
  return tutorials.map((tutorial) => ({
    slug: tutorial.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tutorial = await getTutorialContent(slug);

  if (!tutorial) {
    return {
      title: "Tutorial Not Found",
    };
  }

  return {
    title: `${tutorial.title} | Ditanyain`,
    description: `Learn about ${tutorial.title}`,
  };
}

export default async function TutorialPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tutorial = await getTutorialContent(slug);

  if (!tutorial) {
    notFound();
  }

  const allTutorials = await getTutorialsList();
  const currentIndex = allTutorials.findIndex((t) => t.id === slug);
  const prevTutorial = currentIndex > 0 ? allTutorials[currentIndex - 1] : null;
  const nextTutorial =
    currentIndex < allTutorials.length - 1
      ? allTutorials[currentIndex + 1]
      : null;

  return (
    <>
      <TutorialSidebar tutorials={allTutorials} />
      <div className="py-8">
        <Mdx markdown={tutorial.content} />
        <EmbedCard tutorialId={slug} />
        <TutorialNavigation
          prevTutorial={prevTutorial}
          nextTutorial={nextTutorial}
        />
      </div>
    </>
  );
}
