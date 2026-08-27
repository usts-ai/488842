import React from 'react';
import { motion } from 'framer-motion';
import { categories, EventCategory } from '../data/mockData';

interface CategoryFilterProps {
  active: EventCategory | 'all';
  onChange: (cat: EventCategory | 'all') => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ active, onChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.45 }}
      className="mt-6 flex gap-2 overflow-x-auto px-5 pb-1 no-scrollbar"
    >
      {categories.map((cat, i) => {
        const isActive = active === cat.id;
        return (
          <motion.button
            key={cat.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(cat.id)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              isActive ? 'text-white' : 'text-white/50 hover:text-white/80'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeCategory"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 shadow-md shadow-violet-500/40"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </motion.button>
        );
      })}
    </motion.div>
  );
};

export default CategoryFilter;
