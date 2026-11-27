import React from 'react';
import { motion } from 'framer-motion';
import { footerLinks } from '../data/mockData';

const socials = [
  {
    label: 'Instagram',
    path: 'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.2 2.3.4.6.2 1 .5 1.5 1 .4.4.7.9 1 1.5.2.4.4 1.1.4 2.3.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.9-.4 2.3-.2.6-.5 1-1 1.5-.4.4-.9.7-1.5 1-.4.2-1.1.4-2.3.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.2-2.3-.4-.6-.2-1-.5-1.5-1-.4-.4-.7-.9-1-1.5-.2-.4-.4-1.1-.4-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.9.4-2.3.2-.6.5-1 1-1.5.4-.4.9-.7 1.5-1 .4-.2 1.1-.4 2.3-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.2 0-3.5 0-4.8.1-1 .1-1.6.2-1.9.4-.5.2-.8.4-1.1.7-.3.3-.5.6-.7 1.1-.2.3-.3.9-.4 1.9-.1 1.2-.1 1.6-.1 4.8s0 3.5.1 4.8c.1 1 .2 1.6.4 1.9.2.5.4.8.7 1.1.3.3.6.5 1.1.7.3.2.9.3 1.9.4 1.2.1 1.6.1 4.8.1s3.5 0 4.8-.1c1-.1 1.6-.2 1.9-.4.5-.2.8-.4 1.1-.7.3-.3.5-.6.7-1.1.2-.3.3-.9.4-1.9.1-1.2.1-1.6.1-4.8s0-3.5-.1-4.8c-.1-1-.2-1.6-.4-1.9-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.5-1.1-.7-.3-.2-.9-.3-1.9-.4-1.3-.1-1.6-.1-4.8-.1zm0 3.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zm0 1.8a3.1 3.1 0 100 6.2 3.1 3.1 0 000-6.2zm6.4-2.1a1.2 1.2 0 11-2.3 0 1.2 1.2 0 012.3 0z',
  },
  {
    label: 'Facebook',
    path: 'M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z',
  },
  {
    label: 'LinkedIn',
    path: 'M6.5 9.5H3.5V20h3V9.5zM5 3.5A1.75 1.75 0 105 7a1.75 1.75 0 000-3.5zM20.5 20h-3v-5.3c0-1.3-.5-2.2-1.7-2.2-1 0-1.5.7-1.7 1.3-.1.2-.1.5-.1.8V20h-3s.1-9.3 0-10.5h3v1.5c.4-.6 1.2-1.7 3.1-1.7 2.3 0 4 1.5 4 4.7V20z',
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#003366] text-white">
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 0%, #00C9FF55, transparent 50%), radial-gradient(ellipse at 80% 100%, #FF660055, transparent 45%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6600] to-[#FF5252]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L14.5 9H22L16 13.5L18.5 21L12 16.5L5.5 21L8 13.5L2 9H9.5L12 2Z"
                    fill="white"
                  />
                </svg>
              </span>
              <span className="font-[Syne] text-2xl" style={{ fontWeight: 800 }}>
                Pépites
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-5">
              La pépite locale qui relie artisans, créateurs et particuliers près
              de chez vous.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-gradient-to-br hover:from-[#00C9FF] hover:to-[#92FE9D] hover:text-[#003366] transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-[Syne] text-sm uppercase tracking-widest text-[#00C9FF] mb-4">
              Découvrir
            </h4>
            <ul className="space-y-2">
              {footerLinks.decouvrir.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#fil"
                    whileHover={{ x: 6 }}
                    className="inline-block text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[Syne] text-sm uppercase tracking-widest text-[#00C9FF] mb-4">
              Professionnels
            </h4>
            <ul className="space-y-2">
              {footerLinks.pros.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#fil"
                    whileHover={{ x: 6 }}
                    className="inline-block text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[Syne] text-sm uppercase tracking-widest text-[#00C9FF] mb-4">
              Légal
            </h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#top"
                    whileHover={{ x: 6 }}
                    className="inline-block text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mt-6 rounded-2xl p-[1px] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
            >
              <div className="rounded-2xl bg-[#003366] px-4 py-3">
                <p className="text-xs text-white/60 mb-1">Offre Pro</p>
                <p className="font-[Syne] text-lg" style={{ fontWeight: 700 }}>
                  12 € HT / mois
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Pépites — Tous droits réservés</p>
          <p>Données hébergées en Europe · Conforme RGPD</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
