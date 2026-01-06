import { ArrowRight } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-3xl space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl text-foreground">
            Belajar JavaScript dari Nol sampai Mahir
          </h1>
          <p className="text-xl text-muted-foreground max-w-[700px]">
            Panduan komprehensif untuk memahami dasar-dasar pemrograman web
            modern. Mulai perjalanan coding Anda hari ini dengan materi yang
            terstruktur.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/tutorials/1"
            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
          >
            Mulai Belajar Sekarang
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <a
            href="#curriculum"
            className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            Lihat Kurikulum
          </a>
        </div>
      </div>
    </section>
  );
};

export { HeroSection };
