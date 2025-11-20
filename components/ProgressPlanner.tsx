'use client';

import { studyRoadmap } from "@/content/lessonData";
import { useState } from "react";

export function ProgressPlanner() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedBlock = studyRoadmap[selectedIndex];

  return (
    <section className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-wide text-primary-600">
          Plan d&apos;étude
        </p>
        <h2 className="text-3xl font-bold text-slate-900">
          Structure tes 4 premières semaines
        </h2>
        <p className="max-w-2xl text-slate-600">
          Chaque bloc correspond à une routine courte. Cette organisation t&apos;aide
          à progresser sans surcharge et à garder des rituels motivants.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid gap-5 sm:grid-cols-3">
          {studyRoadmap.map((step, index) => (
            <button
              key={step.title}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`glass-panel flex h-full flex-col justify-between rounded-3xl border px-6 py-5 text-left transition ${
                selectedIndex === index
                  ? "border-primary-300 bg-white shadow-card"
                  : "border-slate-200 bg-white/80 hover:border-primary-200"
              }`}
            >
              <div>
                <p className="text-xs uppercase tracking-widest text-primary-500">
                  Étape {index + 1}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{step.description}</p>
              </div>
              <div className="mt-4 text-sm text-primary-700">
                <p className="font-semibold">{step.duration}</p>
              </div>
            </button>
          ))}
        </div>
        <aside className="space-y-4 rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-[2px] text-white shadow-card">
          <div className="space-y-4 rounded-[calc(theme(borderRadius.3xl)-2px)] bg-slate-950/20 p-8">
            <p className="text-xs uppercase tracking-wide text-white/60">
              Focalise ton énergie
            </p>
            <h3 className="text-2xl font-semibold">{selectedBlock.title}</h3>
            <ul className="space-y-3 text-sm text-white/90">
              {selectedBlock.focus.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs font-semibold">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="rounded-2xl bg-white/10 p-4 text-sm text-white/80">
              Astuce : définis un rappel quotidien de 15 minutes. Consistency
              beats intensity !
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
