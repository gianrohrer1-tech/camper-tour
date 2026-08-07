import React from 'react';
import { motion } from 'framer-motion';

export default function StopCard({ stop }) {
  if (!stop) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="card p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-1">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-white/10" style={{ minHeight: 180 }}>
            <img src={stop.img} alt={stop.title} className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl font-semibold">{stop.title}</h3>
              <div className="text-sm text-muted mt-1">{stop.location}</div>
            </div>
            <div className="text-sm text-muted">Dauer: ~45 min</div>
          </div>

          <p className="mt-4 text-muted leading-relaxed">{stop.text}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <div className="px-3 py-2 rounded-xl bg-white/40 text-sm">Fotospot</div>
            <div className="px-3 py-2 rounded-xl bg-white/40 text-sm">Picknick</div>
            <div className="px-3 py-2 rounded-xl bg-white/40 text-sm">Leichte Wanderung</div>
            <div className="px-3 py-2 rounded-xl bg-white/40 text-sm">Sonnenuntergang</div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="px-4 py-2 rounded-2xl bg-primary-500 text-white">Route planen</button>
            <button className="px-4 py-2 rounded-2xl bg-white/60">Mehr Bilder</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
