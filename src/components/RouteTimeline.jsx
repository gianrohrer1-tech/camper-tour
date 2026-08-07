import React from 'react';
import { motion } from 'framer-motion';
import IconLocation from '../assets/icons/location.svg';

export default function RouteTimeline({ stops, activeStop, onSelect }) {
  return (
    <div id="route" className="mt-6">
      <div className="overflow-x-auto -mx-4 px-4">
        <div className="min-w-[720px] p-6 rounded-3xl bg-gradient-to-r from-white/30 to-white/20 backdrop-blur-sm border border-white/20 shadow-soft">
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <svg viewBox="0 0 800 120" width="100%" height="120" className="block">
                {/* stylische Verlaufslinie */}
                <defs>
                  <linearGradient id="g" x1="0" x2="1">
                    <stop offset="0" stopColor="#A6C8FF" />
                    <stop offset="1" stopColor="#D8F0FF" />
                  </linearGradient>
                </defs>
                <path d="M40 80 C160 20, 320 140, 480 60 C620 0, 760 70, 760 70" fill="transparent" stroke="url(#g)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                {stops.map((s, i) => {
                  const cx = 40 + i * 170;
                  const cy = 80 - (i % 2 === 0 ? 10 : -10);
                  const active = activeStop === s.id;
                  return (
                    <g key={s.id} transform={`translate(${cx}, ${cy})`} style={{ cursor: 'pointer' }} onClick={() => onSelect(s.id)}>
                      <circle r={active ? 16 : 11} fill={active ? '#2B6CF6' : '#fff'} stroke={active ? '#2B6CF6' : '#dbe6f9'} strokeWidth={active ? 3 : 2} />
                      <image href={s.img} x="-24" y="-64" height="48" width="48" clipPath="rounded" />
                      <text x="0" y="40" textAnchor="middle" className={`text-xs ${active ? 'font-semibold fill-white' : 'text-muted'}`} style={{ fontSize: 12 }}>
                        {s.location}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
