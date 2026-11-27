import React, { useMemo, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BottomNav from '../components/BottomNav';
import CategoryFilter from '../components/CategoryFilter';
import RealizationCard from '../components/RealizationCard';
import { Metier, realisations } from '../data/mockData';

const HomePage: React.FC = () => {
  const [metier, setMetier] = useState<Metier>('Tous');
  const [nav, setNav] = useState('decouvrir');
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const filtered = useMemo(() => {
    return realisations.filter((r) => {
      const matchMetier = metier === 'Tous' || r.metier === metier;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        r.titre.toLowerCase().includes(q) ||
        r.pro.nom.toLowerCase().includes(q) ||
        r.pro.metierLabel.toLowerCase().includes(q) ||
        r.ville.toLowerCase().includes(q);
      return matchMetier && matchQuery;
    });
  }, [metier, query]);

  const focusSearch = () => {
    setNav('recherche');
    setTimeout(() => searchRef.current?.focus(), 120);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F4F8FB] text-[#1a1a1a] overflow-x-hidden">
      <Header onSearchFocus={focusSearch} />

      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex items-end overflow-hidden"
      >
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1600&q=80"
            alt="Atelier artisanal"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,51,102,0.35) 0%, rgba(0,51,102,0.55) 45%, rgba(0,51,102,0.92) 100%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,201,255,0.25), transparent 40%, rgba(146,254,157,0.2))',
            }}
          />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity, y: titleY }}
          className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-24 sm:pb-28 pt-28"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur px-3 py-1.5 text-xs sm:text-sm text-white/90 mb-5 border border-white/15"
          >
            <span className="h-2 w-2 rounded-full bg-[#92FE9D] animate-pulse" />
            Mise en relation locale · iOS & Android
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-[Syne] text-white leading-[0.95] mb-5"
            style={{
              fontWeight: 800,
              fontSize: 'clamp(2.8rem, 10vw, 6.5rem)',
            }}
          >
            Pépites
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.65 }}
            className="max-w-xl text-white/85 text-base sm:text-lg leading-relaxed mb-8"
          >
            Découvrez les talents près de chez vous à travers leurs réalisations.
            Artisans, créateurs, beauté, services et restauration — en un fil.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.55 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <motion.a
              href="#fil"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-xl bg-[#FF6600] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg hover:bg-[#e55c00] transition-colors"
            >
              Explorer le fil
            </motion.a>
            <motion.a
              href="#fil"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 backdrop-blur px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-colors"
            >
              Je suis professionnel
            </motion.a>
          </motion.div>

        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/70"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </motion.div>
      </section>

      <section id="fil" className="relative z-10 -mt-6 sm:-mt-10 pb-28 md:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white/90 backdrop-blur-xl border border-white shadow-[0_20px_60px_rgba(0,51,102,0.12)] p-4 sm:p-6 mb-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#FF6600] font-semibold mb-1">
                  Fil de découverte
                </p>
                <h2
                  className="font-[Syne] text-2xl sm:text-3xl text-[#003366]"
                  style={{ fontWeight: 800 }}
                >
                  Les pépites autour de vous
                </h2>
              </div>
              <div className="relative w-full sm:w-72">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#003366]/40"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3-3" />
                </svg>
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Métier, ville, professionnel…"
                  className="w-full rounded-xl border border-[#003366]/12 bg-[#F4F8FB] pl-10 pr-4 py-3 text-sm text-[#003366] placeholder:text-[#003366]/40 outline-none focus:border-[#00C9FF] focus:ring-2 focus:ring-[#00C9FF]/20 transition"
                />
              </div>
            </div>

            <CategoryFilter active={metier} onChange={setMetier} />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${metier}-${query}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {filtered.length === 0 ? (
                <div className="sm:col-span-2 lg:col-span-3 rounded-2xl bg-white border border-[#003366]/8 p-10 text-center">
                  <p className="font-[Syne] text-xl text-[#003366] mb-2" style={{ fontWeight: 700 }}>
                    Aucune pépite trouvée
                  </p>
                  <p className="text-sm text-[#003366]/60">
                    Essayez un autre métier ou une autre localisation.
                  </p>
                </div>
              ) : (
                filtered.map((item, index) => (
                  <RealizationCard
                    key={item.id}
                    item={item}
                    index={index}
                    featured={index === 0}
                  />
                ))
              )}
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 sm:mt-14 rounded-3xl overflow-hidden relative"
          >
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(90deg, #003366, #004d8c 50%, #FF6600)',
              }}
            />
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background: 'linear-gradient(90deg, #00C9FF, transparent, #92FE9D)',
              }}
            />
            <div className="relative px-6 sm:px-10 py-10 sm:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-lg">
                <h3
                  className="font-[Syne] text-2xl sm:text-3xl text-white mb-3"
                  style={{ fontWeight: 800 }}
                >
                  Vous êtes artisan ou créateur ?
                </h3>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                  Publiez vos réalisations, recevez des demandes locales et
                  passez en Pro pour plus de visibilité — dès 12 € HT / mois.
                </p>
              </div>
              <motion.a
                href="#top"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center shrink-0 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#003366] hover:bg-[#F4F8FB] transition-colors"
              >
                Créer mon profil
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <BottomNav active={nav} onChange={setNav} />
    </div>
  );
};

export default HomePage;
