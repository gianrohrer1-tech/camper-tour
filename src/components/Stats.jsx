import React from 'react';

export default function Stats() {
  return (
    <div className="mt-3 grid grid-cols-2 gap-3">
      <div className="p-3 rounded-xl bg-white/40 text-center">
        <div className="text-2xl font-semibold">5</div>
        <div className="text-xs text-muted">Stops</div>
      </div>
      <div className="p-3 rounded-xl bg-white/40 text-center">
        <div className="text-2xl font-semibold">4</div>
        <div className="text-xs text-muted">Crewmitglieder</div>
      </div>
      <div className="p-3 rounded-xl bg-white/40 text-center">
        <div className="text-2xl font-semibold">~120 km</div>
        <div className="text-xs text-muted">Strecke</div>
      </div>
      <div className="p-3 rounded-xl bg-white/40 text-center">
        <div className="text-2xl font-semibold">∞</div>
        <div className="text-xs text-muted">Geschichten</div>
      </div>
    </div>
  );
}
