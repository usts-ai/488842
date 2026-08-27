import React from 'react';
import { motion } from 'framer-motion';
import { navItems } from '../data/mockData';
import { IconCompass, IconHome, IconMessage, IconUser } from './icons';

interface BottomNavProps {
  active: string;
  onChange: (id: string) => void;
}

const iconMap: Record<string, React.FC<{ className?: string; filled?: boolean }>> = {
  home: IconHome,
  explore: IconCompass,
  messages: IconMessage,
  profile: IconUser,
};

const BottomNav: React.FC<BottomNavProps> = ({ active, onChange }) => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-0 left-1/2 z-50 w-full max-w-md -translate-x-1/2 border-t border-white/10 bg-[#0a0612]/90 px-4 pb-6 pt-3 backdrop-blur-xl"
    >
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = iconMap[item.id];
          const isActive = active === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => onChange(item.id)}
              whileTap={{ scale: 0.9 }}
              className="relative flex flex-col items-center gap-1 px-3 py-1"
            >
              {isActive && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute -top-3 h-1 w-8 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                className={`h-6 w-6 transition-colors ${isActive ? 'text-cyan-400' : 'text-white/40'}`}
                filled={isActive}
              />
              <span
                className={`text-[10px] font-medium transition-colors ${
                  isActive ? 'text-cyan-400' : 'text-white/40'
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
};

export default BottomNav;
