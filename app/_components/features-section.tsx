import { BookOpen, Code, Terminal } from "lucide-react";

const FeaturesSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <div className="inline-block rounded-lg bg-primary/10 p-3 text-primary">
            <BookOpen size={24} />
          </div>
          <h3 className="text-xl font-bold">Materi Terstruktur</h3>
          <p className="text-muted-foreground">
            Disusun secara sistematis untuk memudahkan pemula memahami konsep
            dasar hingga lanjut.
          </p>
        </div>
        <div className="space-y-3">
          <div className="inline-block rounded-lg bg-primary/10 p-3 text-primary">
            <Code size={24} />
          </div>
          <h3 className="text-xl font-bold">Contoh Kode Nyata</h3>
          <p className="text-muted-foreground">
            Belajar dari contoh kode yang relevan dengan kasus penggunaan di
            dunia nyata.
          </p>
        </div>
        <div className="space-y-3">
          <div className="inline-block rounded-lg bg-primary/10 p-3 text-primary">
            <Terminal size={24} />
          </div>
          <h3 className="text-xl font-bold">Latihan Interaktif</h3>
          <p className="text-muted-foreground">
            Uji pemahaman Anda dengan mencoba menjalankan kode secara langsung.
          </p>
        </div>
      </div>
    </section>
  );
};

export { FeaturesSection };
