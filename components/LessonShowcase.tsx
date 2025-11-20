'use client';

import { useMemo, useState } from "react";
import { lessons, type Lesson } from "@/content/lessonData";
import clsx from "clsx";
import Link from "next/link";

type LessonCardProps = {
  lesson: Lesson;
  isActive: boolean;
  onSelect: () => void;
};

function LessonCard({ lesson, isActive, onSelect }: LessonCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      className={clsx(
        "flex cursor-pointer flex-col gap-4 rounded-3xl border p-6 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:ring-offset-2",
        isActive
          ? "border-primary-300 bg-white shadow-card"
          : "border-slate-200 bg-white/80 hover:border-primary-200 hover:shadow-card"
      )}
    >
      <div className="flex items-center gap-3 text-sm text-slate-500">
        <span className="rounded-full bg-primary-50 px-3 py-1 font-medium text-primary-700">
          {lesson.theme}
        </span>
        <span>{lesson.goal}</span>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-slate-900">{lesson.title}</h3>
        <p className="mt-2 text-slate-600">{lesson.description}</p>
      </div>
      <ul className="grid gap-3">
        {lesson.phrases.slice(0, 3).map((phrase) => (
          <li
            key={phrase.turkish}
            className="flex flex-col rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-semibold text-primary-700">
                {phrase.turkish}
              </span>
              <span>{phrase.translation}</span>
            </div>
            <span className="text-xs uppercase tracking-wide text-slate-500">
              {phrase.phonetic}
            </span>
          </li>
        ))}
      </ul>
      <Link
        href={`/lessons/${lesson.slug}`}
        className="mt-auto inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700"
      >
        Explorer la leçon
      </Link>
    </article>
  );
}

export function LessonShowcase() {
  const [activeSlug, setActiveSlug] = useState(lessons[0]?.slug ?? "");
  const activeLesson = useMemo(
    () => lessons.find((lesson) => lesson.slug === activeSlug) ?? lessons[0],
    [activeSlug]
  );

  return (
    <section id="parcours" className="space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <header>
          <p className="text-sm uppercase tracking-wide text-primary-600">
            Parcours guidé
          </p>
          <h2 className="text-3xl font-bold text-slate-900">
            Structure ton apprentissage du turc
          </h2>
          <p className="mt-2 max-w-xl text-slate-600">
            Chaque leçon combine vocabulaire, grammaire et culture. Clique sur
            une carte pour découvrir les objectifs détaillés.
          </p>
        </header>
        <div className="rounded-full border border-primary-200 bg-white px-4 py-2 text-sm text-primary-700">
          3 modules disponibles • de 20 à 35 minutes chacun
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="grid gap-6 sm:grid-cols-2">
          {lessons.map((lesson) => (
            <LessonCard
              key={lesson.slug}
              lesson={lesson}
              isActive={activeSlug === lesson.slug}
              onSelect={() => setActiveSlug(lesson.slug)}
            />
          ))}
        </div>
        {activeLesson && (
          <aside className="glass-panel sticky top-6 flex h-fit flex-col gap-6 rounded-3xl border border-primary-100 bg-primary-50/60 p-8">
            <h3 className="text-2xl font-semibold text-primary-800">
              Ce que tu vas maîtriser
            </h3>
            <ul className="space-y-4 text-sm text-primary-900">
              {activeLesson?.phrases.map((phrase) => (
                <li key={phrase.turkish} className="rounded-2xl bg-white/70 p-4">
                  <p className="font-semibold text-primary-700">
                    {phrase.turkish}
                  </p>
                  <p className="text-primary-500">{phrase.phonetic}</p>
                  <p className="text-primary-800">{phrase.translation}</p>
                  {phrase.context && (
                    <p className="text-xs uppercase tracking-wide text-primary-400">
                      {phrase.context}
                    </p>
                  )}
                </li>
              ))}
            </ul>
            {activeLesson?.culturalTips && (
              <div className="space-y-2 rounded-2xl bg-white/80 p-4 text-sm text-slate-600">
                <h4 className="text-base font-semibold text-primary-800">
                  Astuces culturelles
                </h4>
                <ul className="space-y-2">
                  {activeLesson.culturalTips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <span className="text-primary-600">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        )}
      </div>
    </section>
  );
}
