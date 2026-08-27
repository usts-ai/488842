import React from 'react';
import { motion } from 'framer-motion';
import { NoctisEvent } from '../data/mockData';
import { IconStar } from './icons';

interface EventListItemProps {
  event: NoctisEvent;
  index: number;
}

const EventListItem: React.FC<EventListItemProps> = ({ event, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ x: 4 }}
      className="group flex cursor-pointer gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-3 transition-colors hover:border-violet-500/30 hover:bg-white/[0.06]"
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-violet-900/20 mix-blend-overlay" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <h4 className="truncate text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
          {event.title}
        </h4>
        <p className="truncate text-xs text-white/50">{event.venue}</p>
        <div className="mt-2 flex items-center gap-3">
          <span className="text-[11px] text-white/40">{event.date} · {event.time}</span>
          <span className="flex items-center gap-0.5 text-[11px] text-amber-400">
            <IconStar className="h-3 w-3" />
            {event.rating}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end justify-center">
        <span className="text-xs font-semibold text-cyan-400">{event.price}</span>
        <span className="mt-1 text-[10px] text-white/30">{event.distance}</span>
      </div>
    </motion.div>
  );
};

export default EventListItem;
