import React from 'react';
import { motion } from 'framer-motion';
import { IconBell, IconMap } from './icons';

const AppHeader: React.FC = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex items-center justify-between px-5 pt-12 pb-4"
    >
      <div>
        <motion.p
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400"
        >
          Bienvenue
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-white"
        >
          Noctis
          <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">.</span>
        </motion.h1>
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
          aria-label="Localisation"
        >
          <IconMap className="h-5 w-5 text-cyan-400" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
          aria-label="Notifications"
        >
          <IconBell className="h-5 w-5 text-violet-300" />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-violet-600 text-[9px] font-bold text-white">
            3
          </span>
        </motion.button>
      </div>
    </motion.header>
  );
};

export default AppHeader;
