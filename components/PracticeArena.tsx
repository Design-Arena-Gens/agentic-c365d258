'use client';

import { useMemo, useState } from "react";
import { lessons } from "@/content/lessonData";
import clsx from "clsx";

type Practice = (typeof lessons)[number]["practicePrompts"][number];

const categories = [
  {
    id: "vocabulaire",
    label: "Révise ton vocabulaire",
    description:
      "Sélectionne la bonne traduction pour renforcer tes automatismes."
  },
  {
    id: "grammaire",
    label: "Sens des suffixes",
    description:
      "Observe la logique des suffixes turcs grâce aux activités ciblées."
  },
  {
    id: "conversation",
    label: "Réflexes conversationnels",
    description:
      "Mets-toi en situation à l'oral et vérifie ta fluidité en questions."
  }
];

function getExercises(category: string): Practice[] {
  const allPractices = lessons.flatMap((lesson) => lesson.practicePrompts);
  if (category === "conversation") {
    return allPractices.filter((exercise) => exercise.type !== "fill-in");
  }
  if (category === "grammaire") {
    return allPractices.filter((exercise) => exercise.type !== "order");
  }
  return allPractices;
}

function MultipleChoice({
  exercise,
  onValidate,
  isAnswered
}: {
  exercise: Practice;
  onValidate: (isCorrect: boolean) => void;
  isAnswered: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <ul className="grid gap-3">
        {exercise.options?.map((option) => {
          const isCorrect = option === exercise.answer;
          const isSelected = option === selected;

          return (
            <li key={option}>
              <button
                type="button"
                disabled={isAnswered}
                onClick={() => {
                  setSelected(option);
                  onValidate(isCorrect);
                }}
                className={clsx(
                  "w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition",
                  isAnswered && isCorrect
                    ? "border-green-400 bg-green-50 text-green-700"
                    : "border-slate-200 bg-white hover:border-primary-200 hover:bg-primary-50/60",
                  isAnswered && isSelected && !isCorrect
                    ? "border-red-300 bg-red-50 text-red-600"
                    : undefined
                )}
              >
                {option}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FillInBlank({
  exercise,
  onValidate,
  isAnswered
}: {
  exercise: Practice;
  onValidate: (isCorrect: boolean) => void;
  isAnswered: boolean;
}) {
  const [input, setInput] = useState("");

  return (
    <form
      className="flex flex-col gap-4 sm:flex-row sm:items-center"
      onSubmit={(event) => {
        event.preventDefault();
        const normalizedInput = input.trim().toLowerCase();
        const normalizedAnswer = (exercise.answer as string).toLowerCase();
        onValidate(normalizedInput === normalizedAnswer);
      }}
    >
      <input
        disabled={isAnswered}
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Écris ta réponse ici"
        className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
      />
      <button
        type="submit"
        disabled={isAnswered}
        className="rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        Vérifier
      </button>
    </form>
  );
}

function OrderWords({
  exercise,
  onValidate,
  isAnswered
}: {
  exercise: Practice;
  onValidate: (isCorrect: boolean) => void;
  isAnswered: boolean;
}) {
  const correctOrder = exercise.answer as string[];
  const [selection, setSelection] = useState<string[]>([]);
  const [available, setAvailable] = useState<string[]>(
    exercise.prompt
      .split(":")[1]
      ?.replace("[", "")
      ?.replace("]", "")
      ?.split(",")
      .map((word) => word.trim())
      .filter(Boolean) ?? []
  );

  const moveWord = (word: string, source: "available" | "selection") => {
    if (isAnswered) return;
    if (source === "available") {
      setAvailable((prev) => prev.filter((item) => item !== word));
      setSelection((prev) => [...prev, word]);
    } else {
      setSelection((prev) => prev.filter((item) => item !== word));
      setAvailable((prev) => [...prev, word]);
    }
  };

  return (
    <div className="space-y-6 text-sm">
      <div className="rounded-2xl border border-primary-200 bg-primary-50/60 p-4">
        <p className="font-semibold text-primary-700">Réponse proposée</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {selection.length === 0 && (
            <p className="italic text-primary-400">Clique sur les mots pour former ta phrase</p>
          )}
          {selection.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => moveWord(word, "selection")}
              className="rounded-full bg-primary-600 px-4 py-2 font-semibold text-white transition hover:bg-primary-700"
            >
              {word}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <p className="font-semibold text-slate-700">Mots disponibles</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {available.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => moveWord(word, "available")}
              className="rounded-full bg-slate-100 px-4 py-2 font-medium text-slate-700 transition hover:bg-primary-100 hover:text-primary-700"
            >
              {word}
            </button>
          ))}
        </div>
      </div>
      <button
        type="button"
        disabled={isAnswered}
        onClick={() => onValidate(selection.join(" ") === correctOrder.join(" "))}
        className="rounded-full bg-primary-600 px-6 py-3 font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        Vérifier la phrase
      </button>
    </div>
  );
}

export function PracticeArena() {
  const [category, setCategory] = useState(categories[0]?.id ?? "vocabulaire");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState({ correct: 0, attempts: 0 });

  const exercises = useMemo(() => getExercises(category), [category]);
  const currentExercise = exercises[currentIndex];

  const handleValidate = (isCorrect: boolean) => {
    setIsAnswered(true);
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      attempts: prev.attempts + 1
    }));
    setFeedback(
      isCorrect
        ? "Bravo ! Ton intuition est la bonne."
        : "Regarde l'explication ci-dessous pour mieux comprendre."
    );
  };

  const goNext = () => {
    setIsAnswered(false);
    setFeedback(null);
    setCurrentIndex((prev) => (prev + 1) % exercises.length);
  };

  return (
    <section id="pratique" className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-wide text-primary-600">
          Atelier de pratique
        </p>
        <h2 className="text-3xl font-bold text-slate-900">
          Entraîne-toi immédiatement en situation réelle
        </h2>
        <p className="max-w-2xl text-slate-600">
          Chaque feedback met l&apos;accent sur la logique interne du turc. Refais
          l&apos;exercice jusqu&apos;à ce que la réponse devienne automatique.
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setCategory(item.id);
              setCurrentIndex(0);
              setFeedback(null);
              setIsAnswered(false);
            }}
            className={clsx(
              "rounded-full border px-4 py-2 text-sm font-semibold transition",
              category === item.id
                ? "border-primary-300 bg-primary-50 text-primary-700"
                : "border-slate-200 bg-white text-slate-600 hover:border-primary-200 hover:text-primary-700"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="glass-panel rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
          {currentExercise ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
                <span>Exercice {currentIndex + 1}</span>
                <span>
                  Score: {score.correct}/{score.attempts}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                {currentExercise.prompt}
              </h3>

              {currentExercise.type === "multiple-choice" && (
                <MultipleChoice
                  exercise={currentExercise}
                  onValidate={handleValidate}
                  isAnswered={isAnswered}
                />
              )}
              {currentExercise.type === "fill-in" && (
                <FillInBlank
                  exercise={currentExercise}
                  onValidate={handleValidate}
                  isAnswered={isAnswered}
                />
              )}
              {currentExercise.type === "order" && (
                <OrderWords
                  exercise={currentExercise}
                  onValidate={handleValidate}
                  isAnswered={isAnswered}
                />
              )}

              {isAnswered && (
                <div
                  className={clsx(
                    "rounded-2xl border p-4 text-sm",
                    feedback?.startsWith("Bravo")
                      ? "border-green-300 bg-green-50 text-green-700"
                      : "border-orange-300 bg-orange-50 text-orange-700"
                  )}
                >
                  <p className="font-semibold">{feedback}</p>
                  <p className="mt-2 text-slate-600">
                    {currentExercise.explanation}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={goNext}
                  className="rounded-full bg-primary-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-primary-700"
                >
                  Exercice suivant
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAnswered(false);
                    setFeedback(null);
                  }}
                  className="rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary-200 hover:text-primary-700"
                >
                  Recommencer
                </button>
              </div>
            </div>
          ) : (
            <p className="text-slate-600">
              Choisis une catégorie pour démarrer un entraînement personnalisé.
            </p>
          )}
        </div>

        <aside className="space-y-4 rounded-3xl border border-primary-100 bg-primary-50/70 p-6 text-sm text-primary-800">
          <h3 className="text-lg font-semibold text-primary-900">
            Conseil de coach
          </h3>
          <p>
            Concentre-toi sur l&apos;harmonie vocalique : les voyelles de tes suffixes
            doivent s&apos;adapter au mot qu&apos;elles suivent. Par exemple, «adım» se
            prononce avec «-ım» car «ad» contient une voyelle arrière.
          </p>
          <p>
            Ose répéter à voix haute. La gymnastique linguistique est essentielle
            pour t&apos;habituer aux sons turcs.
          </p>
          <div className="rounded-2xl bg-white/70 p-4 text-primary-700">
            <p className="text-xs uppercase tracking-wide text-primary-400">
              Astuce
            </p>
            <p className="mt-2 font-semibold">
              Note la question «mı/mi/mu/mü» : sa voyelle s&apos;accorde toujours avec le
              mot précédant.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
