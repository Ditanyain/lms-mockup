import fs from "fs/promises";
import path from "path";

export interface TutorialMeta {
  id: string;
  title: string;
}

const TUTORIALS_DIR = path.join(process.cwd(), "tutorials");

export async function getTutorialsList(): Promise<TutorialMeta[]> {
  const files = await fs.readdir(TUTORIALS_DIR);

  const tutorials = await Promise.all(
    files
      .filter((f) => f.endsWith(".mdx"))
      .map(async (file) => {
        const id = file.replace(".mdx", "");

        const content = await fs.readFile(
          path.join(TUTORIALS_DIR, file),
          "utf-8"
        );

        const matchTitle = /^#\s+(.+)$/m.exec(content);
        const title = matchTitle?.[1] ?? `Tutorial ${id}`;

        return { id, title };
      })
  );

  return tutorials.sort((a, b) => Number(a.id) - Number(b.id));
}
