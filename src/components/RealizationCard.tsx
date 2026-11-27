import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Realisation } from '../data/mockData';

interface RealizationCardProps {
  item: Realisation;
  index: number;
  featured?: boolean;
}

const RealizationCard: React.FC<RealizationCardProps> = ({
  item,
  index,
  featured = false,
}) => {
  const [liked, setLiked] = useState(false);
  const [hover, setHover] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.36),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`group relative overflow-hidden rounded-2xl bg-white border border-[#003366]/6 shadow-sm hover:shadow-xl transition-shadow duration-500 ${
        featured ? 'sm:col-span-2 sm:row-span-2' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          featured ? 'aspect-[4/3] sm:aspect-[16/11]' : 'aspect-[4/5]'
        }`}
      >
        <motion.img
          src={item.image}
          alt={item.titre}
          loading="lazy"
          animate={{ scale: hover ? 1.08 : 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/85 via-[#003366]/15 to-transparent" />

        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
          <span className="rounded-lg bg-white/95 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-[#003366]">
            {item.distance} · {item.ville}
          </span>
          {item.pro.premium && (
            <span className="rounded-lg bg-gradient-to-r from-[#FF6600] to-[#FF5252] px-2.5 py-1 text-[11px] font-bold text-white">
              Pro
            </span>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <p className="text-[11px] uppercase tracking-wider text-white/70 mb-1">
            {item.pro.metierLabel}
          </p>
          <h3
            className={`font-[Syne] leading-tight mb-2 ${
              featured ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            }`}
            style={{ fontWeight: 700 }}
          >
            {item.titre}
          </h3>
          <p className="text-sm text-white/80 line-clamp-2 mb-3">
            {item.description}
          </p>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={item.pro.avatar}
                alt={item.pro.nom}
                className="h-8 w-8 rounded-full object-cover ring-2 ring-white/40"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{item.pro.nom}</p>
                <p className="text-[11px] text-white/70">
                  ★ {item.pro.note.toFixed(1)} · {item.pro.avis} avis
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                onClick={() => setLiked((v) => !v)}
                className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold backdrop-blur ${
                  liked
                    ? 'bg-[#FF5252] text-white'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M12 21s-7-4.5-9.5-8.5C.5 9 2.5 5.5 6 5.5c2 0 3.5 1.2 4 2.2.5-1 2-2.2 4-2.2 3.5 0 5.5 3.5 3.5 7C19 16.5 12 21 12 21z" />
                </svg>
                {item.likes + (liked ? 1 : 0)}
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                className="rounded-xl bg-[#FF6600] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#e55c00]"
              >
                Contacter
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default RealizationCard;
