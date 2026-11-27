import React from 'react';
import { motion } from 'framer-motion';
import { categories, Metier } from '../data/mockData';

interface CategoryFilterProps {
  active: Metier;
  onChange: (id: Metier) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ active, onChange }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-1 px-1">
      {categories.map((cat, i) => {
        const isActive = active === cat.id;
        return (
          <motion.button
            key={cat.id}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.35 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => onChange(cat.id)}
            className={`relative shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
              isActive ? 'text-white' : 'text-[#003366] bg-white border border-[#003366]/10'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="catActive"
                className="absolute inset-0 rounded-xl"
                style={{ backgroundColor: cat.couleur }}
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
