import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { NoctisEvent } from '../data/mockData';
import { IconCalendar, IconClock, IconStar } from './icons';

interface FeaturedHeroProps {
  event: NoctisEvent;
}

const FeaturedHero: React.FC<FeaturedHeroProps> = ({ event }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.7 }}
      className="mx-5 mt-6"
    >
      <div className="relative overflow-hidden rounded-3xl">
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <img
            src={event.image}
            alt={event.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] via-[#0a0612]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 to-cyan-900/20 mix-blend-overlay" />
        </motion.div>

        <motion.div style={{ opacity }} className="relative z-10 flex min-h-[280px] flex-col justify-end p-6 sm:min-h-[320px]">
          <motion.span
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            À la une ce soir
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="text-2xl font-bold leading-tight text-white sm:text-3xl"
          >
            {event.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-1 text-sm text-white/70"
          >
            {event.venue}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
            className="mt-4 flex flex-wrap items-center gap-4"
          >
            <span className="flex items-center gap-1.5 text-xs text-white/60">
              <IconCalendar className="h-3.5 w-3.5 text-violet-400" />
              {event.date}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-white/60">
              <IconClock className="h-3.5 w-3.5 text-violet-400" />
              {event.time}
            </span>
            <span className="flex items-center gap-1 text-xs text-amber-400">
              <IconStar className="h-3.5 w-3.5" />
              {event.rating} ({event.reviews})
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-5 flex items-center gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(139,92,246,0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30"
            >
              Réserver ma place
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-sm"
            >
              {event.price}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FeaturedHero;
