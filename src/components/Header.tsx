import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onSearchFocus?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearchFocus }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    {
      label: 'Découvrir',
      items: ['Fil local', 'Tendances', 'Près de moi'],
    },
    {
      label: 'Métiers',
      items: ['Artisanat', 'Beauté', 'Restauration', 'Création', 'Services'],
    },
    {
      label: 'Pour les pros',
      items: ['Créer mon profil', 'Offre freemium', 'Publier'],
    },
  ];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#003366]/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#top" className="flex items-center gap-2 group">
            <motion.span
              whileHover={{ rotate: 18, scale: 1.08 }}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6600] to-[#FF5252]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L14.5 9H22L16 13.5L18.5 21L12 16.5L5.5 21L8 13.5L2 9H9.5L12 2Z"
                  fill="white"
                />
              </svg>
            </motion.span>
            <span
              className={`font-[Syne] text-xl sm:text-2xl font-800 tracking-tight transition-colors ${
                scrolled ? 'text-white' : 'text-[#003366]'
              }`}
              style={{ fontWeight: 800 }}
            >
              Pépites
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                    scrolled
                      ? 'text-white/90 hover:text-white hover:bg-white/10'
                      : 'text-[#003366]/80 hover:text-[#003366] hover:bg-[#003366]/5'
                  }`}
                >
                  {link.label}
                </button>
                <AnimatePresence>
                  {openDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 min-w-[180px] rounded-xl bg-white shadow-xl border border-[#003366]/8 overflow-hidden"
                    >
                      {link.items.map((item) => (
                        <a
                          key={item}
                          href="#fil"
                          className="block px-4 py-2.5 text-sm text-[#333] hover:bg-gradient-to-r hover:from-[#00C9FF]/15 hover:to-[#92FE9D]/15 hover:text-[#003366] transition-colors"
                        >
                          {item}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={onSearchFocus}
              className={`hidden sm:flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors ${
                scrolled
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-[#003366]/8 text-[#003366] hover:bg-[#003366]/12'
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3-3" />
              </svg>
              Rechercher
            </motion.button>

            <motion.a
              href="#fil"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="hidden sm:inline-flex items-center rounded-xl bg-[#FF6600] px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-[#e55c00] transition-colors"
            >
              Ouvrir l&apos;app
            </motion.a>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
              className={`md:hidden p-2 rounded-lg ${
                scrolled ? 'text-white' : 'text-[#003366]'
              }`}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-[#003366] border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((link) => (
                <div key={link.label} className="pb-2">
                  <p className="text-[#00C9FF] text-xs uppercase tracking-wider mb-1">
                    {link.label}
                  </p>
                  {link.items.map((item) => (
                    <a
                      key={item}
                      href="#fil"
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 text-white/90 text-sm hover:text-white"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
