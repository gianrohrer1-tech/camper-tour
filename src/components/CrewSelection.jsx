import React from 'react';
import { motion } from 'framer-motion';

export default function CrewSelection({ crew, active, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {crew.map(member => {
        const isActive = member.id === active;
        return (
          <motion.button
            key={member.id}
            onClick={() => onSelect(member.id)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center gap-3 p-3 rounded-2xl transition ${isActive ? 'shadow-glow ring-2 ring-primary-500/30' : 'shadow-sm'}`}
            aria-pressed={isActive}
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${isActive ? 'scale-105' : ''}`}>
              <img src={member.avatar} alt={member.name} className="w-12 h-12" />
            </div>
            <div className="text-left">
              <div className="font-semibold leading-tight">{member.name}</div>
              <div className="text-xs text-muted">{member.role}</div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
