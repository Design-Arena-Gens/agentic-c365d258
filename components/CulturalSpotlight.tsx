'use client';

import { culturalSnapshots } from "@/content/lessonData";
import { useEffect, useState } from "react";

export function CulturalSpotlight() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % culturalSnapshots.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const snapshot = culturalSnapshots[index];

  return (
    <section className="rounded-3xl border border-primary-100 bg-white p-8 shadow-card">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-3">
          <p className="text-sm uppercase tracking-wide text-primary-600">
            Culture minute
          </p>
          <h2 className="text-3xl font-bold text-slate-900">{snapshot.title}</h2>
          <p className="text-slate-600">{snapshot.description}</p>
        </div>
        <div className="flex items-center gap-2 self-start rounded-full bg-primary-50 px-3 py-2 text-xs font-medium text-primary-600">
          {culturalSnapshots.map((_, dotIndex) => (
            <button
              key={_.title}
              type="button"
              onClick={() => setIndex(dotIndex)}
              className={`h-2 w-6 rounded-full transition ${
                dotIndex === index ? "bg-primary-500" : "bg-primary-200"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
