import React from 'react';
import { motion } from 'framer-motion';
import { NoctisEvent } from '../data/mockData';
import { IconStar } from './icons';

interface EventCardProps {
  event: NoctisEvent;
  index: number;
}

const categoryLabels: Record<string, string> = {
  concert: 'Concert',
  soiree: 'Soirée',
  festival: 'Festival',
};

const EventCard: React.FC<EventCardProps> = ({ event, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group w-[260px] shrink-0 cursor-pointer sm:w-[280px]"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="relative h-40 overflow-hidden">
          <motion.img
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4 }}
            src={event.image}
            alt={event.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612]/90 to-transparent" />
          <span className="absolute left-3 top-3 rounded-full bg-violet-600/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            {categoryLabels[event.category]}
          </span>
          <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
            {event.distance}
          </span>
        </div>

        <div className="p-4">
          <h3 className="line-clamp-1 text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
            {event.title}
          </h3>
          <p className="mt-0.5 text-xs text-white/50">{event.venue}</p>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-white/60">
              <span>{event.date}</span>
              <span className="text-white/30">·</span>
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-amber-400">
              <IconStar className="h-3 w-3" />
              {event.rating}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
            <span className="text-xs font-medium text-cyan-400">{event.price}</span>
            <motion.span
              whileHover={{ x: 3 }}
              className="text-xs font-medium text-violet-400"
            >
              Voir détails →
            </motion.span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default EventCard;
