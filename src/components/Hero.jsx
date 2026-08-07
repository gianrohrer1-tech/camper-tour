import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div>
        <motion.h1
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-extrabold leading-tight"
        >
          Camper‑Tour mit Freunden
        </motion.h1>
        <motion.p
          initial={{ y: 6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-3 text-muted max-w-xl"
        >
          Ein kleines Abenteuer, stilvoll verpackt — Sonne, Songs und die perfekte Crew. Keine Sorge: der Plan ist flexibel, aber der Kaffee ist streng reglementiert.
        </motion.p>

        <div className="mt-6 flex gap-3">
          <a className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary-500 text-white shadow-glow hover:scale-105 transition-transform" href="#route">
            Route ansehen
          </a>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/60 backdrop-blur hover:bg-white/70 transition">
            Tour teilen
          </button>
        </div>
      </div>

      <div className="hidden md:block">
        <div className="card p-4 rounded-3xl shadow-glow" style={{ width: 220 }}>
          <div className="text-sm text-muted">Nächster Halt</div>
          <div className="mt-3 font-semibold">Sunset Point</div>
          <div className="mt-2 text-xs text-muted">Perfekt für Fotos und einen dramatischen Sonnenuntergang.</div>
        </div>
      </div>
    </header>
  );
}
