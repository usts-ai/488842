import React from 'react';
import { motion } from 'framer-motion';
import { IconFilter, IconSearch } from './icons';

const SearchBar: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.5 }}
      className="mx-5 flex items-center gap-3"
    >
      <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md">
        <IconSearch className="h-5 w-5 shrink-0 text-violet-400" />
        <input
          type="text"
          readOnly
          placeholder="Rechercher un événement, un lieu..."
          className="w-full bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
        />
      </div>
      <motion.button
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/30"
        aria-label="Filtres"
      >
        <IconFilter className="h-5 w-5 text-white" />
      </motion.button>
    </motion.div>
  );
};

export default SearchBar;
