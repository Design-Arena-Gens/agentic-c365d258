import { lessons } from "@/content/lessonData";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = {
  slug: string;
};

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export default function LessonPage({ params }: { params: Params }) {
  const lesson = lessons.find((item) => item.slug === params.slug);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
      >
        ← Retour aux modules
      </Link>

      <header className="space-y-4">
        <span className="inline-flex items-center justify-center rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700">
          {lesson.theme}
        </span>
        <h1 className="text-4xl font-bold text-slate-900">{lesson.title}</h1>
        <p className="text-lg text-slate-600">{lesson.description}</p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900">
            Vocabulaire clé
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {lesson.phrases.map((phrase) => (
              <li
                key={phrase.turkish}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <p className="text-lg font-semibold text-primary-700">
                  {phrase.turkish}
                </p>
                <p className="text-sm text-primary-500">{phrase.phonetic}</p>
                <p className="mt-2 text-sm text-slate-600">{phrase.translation}</p>
                {phrase.context && (
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {phrase.context}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
        <aside className="space-y-5 rounded-3xl border border-primary-100 bg-primary-50/60 p-6">
          <h2 className="text-xl font-semibold text-primary-800">
            Objectif pédagogique
          </h2>
          <p className="text-sm text-primary-700">{lesson.goal}</p>
          {lesson.grammar && (
            <div className="rounded-2xl bg-white/80 p-4 text-sm text-slate-600">
              <h3 className="text-base font-semibold text-primary-800">
                Focus grammaire : {lesson.grammar.concept}
              </h3>
              <p className="mt-2">{lesson.grammar.explanation}</p>
              <ul className="mt-3 space-y-2 text-primary-700">
                {lesson.grammar.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <span>•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">
          Mise en pratique
        </h2>
        <ul className="grid gap-4">
          {lesson.practicePrompts.map((exercise, index) => (
            <li
              key={exercise.prompt}
              className="rounded-3xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
                <span>Exercice {index + 1}</span>
                <span>{exercise.type}</span>
              </div>
              <p className="mt-3 text-lg font-semibold text-slate-900">
                {exercise.prompt}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {exercise.explanation}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
