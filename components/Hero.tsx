'use client';

import { motion } from "framer-motion";
import Link from "next/link";

const words = [
  { tr: "Merhaba", fr: "Bonjour" },
  { tr: "Teşekkürler", fr: "Merci" },
  { tr: "İyi akşamlar", fr: "Bonsoir" },
  { tr: "Görüşürüz", fr: "À bientôt" }
];

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-white to-primary-50 p-8 shadow-card sm:p-12">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full border border-primary-100 bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700">
            Nouvelle aventure linguistique
          </span>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Apprends le turc avec{" "}
            <span className="gradient-text">des micro-leçons immersives</span>
          </h1>
          <p className="text-lg text-slate-600">
            Plonge dans le vocabulaire essentiel, les structures clés et les
            nuances culturelles du turc. Chaque module est expliqué en français
            clair et te propose des exercices interactifs pour mémoriser plus
            vite.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#parcours"
              className="rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
            >
              Commencer maintenant
            </Link>
            <Link
              href="#pratique"
              className="rounded-full border border-primary-200 px-6 py-3 text-sm font-semibold text-primary-700 transition hover:border-primary-400"
            >
              Essayer un exercice
            </Link>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3">
            <div className="glass-panel rounded-2xl p-4 text-sm">
              <dt className="font-semibold text-primary-700">
                Prononciation guidée
              </dt>
              <dd className="text-slate-600">Transcriptions phonétiques</dd>
            </div>
            <div className="glass-panel rounded-2xl p-4 text-sm">
              <dt className="font-semibold text-primary-700">
                Routines quotidiennes
              </dt>
              <dd className="text-slate-600">Plan d&apos;étude sur 4 semaines</dd>
            </div>
            <div className="glass-panel rounded-2xl p-4 text-sm">
              <dt className="font-semibold text-primary-700">
                Motivation culturelle
              </dt>
              <dd className="text-slate-600">Instantanés authentiques</dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <div className="glass-panel absolute -left-10 top-10 hidden w-60 rounded-3xl p-6 shadow-2xl sm:block">
            <p className="text-sm font-semibold text-primary-700">
              Phrases à retenir
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {words.map((word) => (
                <li
                  key={word.tr}
                  className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3"
                >
                  <span className="font-semibold text-primary-700">{word.tr}</span>
                  <span>{word.fr}</span>
                </li>
              ))}
            </ul>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800 p-[2px] shadow-card"
          >
            <div className="glass-panel rounded-[calc(theme(borderRadius.3xl)-2px)] bg-white/90 p-8">
              <div className="space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-wide text-primary-100">
                    Immersion express
                  </p>
                  <h2 className="text-2xl font-semibold text-white">
                    20 minutes par jour pour progresser
                  </h2>
                </div>
                <div className="space-y-4 text-sm text-white/90">
                  <div>
                    <p className="font-semibold text-white">🔤 Alphabet vivant</p>
                    <p>Comprends chaque son grâce au français</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">🔁 Rituel révision</p>
                    <p>Flashcards intelligentes pour mémoriser sans effort</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      🧭 Astuces de voyage
                    </p>
                    <p>Les mots qui sauvent les situations</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white/20 p-6 text-white">
                  <p className="text-sm uppercase tracking-wide text-white/60">
                    Progrès attendu
                  </p>
                  <p className="mt-2 text-4xl font-bold">+60%</p>
                  <p className="text-sm text-white/80">Compréhension des bases</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
