import { Hero } from "@/components/Hero";
import { LessonShowcase } from "@/components/LessonShowcase";
import { PracticeArena } from "@/components/PracticeArena";
import { ProgressPlanner } from "@/components/ProgressPlanner";
import { CulturalSpotlight } from "@/components/CulturalSpotlight";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl space-y-16 px-4 py-12">
      <Hero />
      <LessonShowcase />
      <PracticeArena />
      <ProgressPlanner />
      <CulturalSpotlight />
      <footer className="rounded-3xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
        Créé pour t&apos;accompagner pas à pas vers la maîtrise du turc. Continue à
        pratiquer chaque jour pour des progrès durables.
      </footer>
    </main>
  );
}
