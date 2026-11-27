import React from 'react';
import { motion } from 'framer-motion';

interface BottomNavProps {
  active: string;
  onChange: (id: string) => void;
}

const icons: Record<string, React.ReactNode> = {
  decouvrir: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  recherche: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3-3" />
    </svg>
  ),
  messages: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 6h16v10H7l-3 3V6z" />
    </svg>
  ),
  profil: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5" />
    </svg>
  ),
};

const items = [
  { id: 'decouvrir', label: 'Découvrir' },
  { id: 'recherche', label: 'Recherche' },
  { id: 'messages', label: 'Messages' },
  { id: 'profil', label: 'Profil' },
];

const BottomNav: React.FC<BottomNavProps> = ({ active, onChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:left-1/2 md:-translate-x-1/2 md:max-w-md md:bottom-4 md:px-3">
      <div className="mx-auto bg-white/95 backdrop-blur-lg border-t md:border border-[#003366]/10 md:rounded-2xl shadow-[0_-4px_24px_rgba(0,45,98,0.08)] px-2 py-2 flex justify-around">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              whileTap={{ scale: 0.9 }}
              className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 min-w-[64px]"
            >
              {isActive && (
                <motion.span
                  layoutId="navGlow"
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#00C9FF]/20 to-[#92FE9D]/25"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                />
              )}
              <span
                className={`relative z-10 transition-colors ${
                  isActive ? 'text-[#FF6600]' : 'text-[#003366]/45'
                }`}
              >
                {icons[item.id]}
              </span>
              <span
                className={`relative z-10 text-[10px] font-semibold ${
                  isActive ? 'text-[#003366]' : 'text-[#003366]/45'
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
