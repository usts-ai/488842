import React from 'react';
import { motion } from 'framer-motion';
import { venues } from '../data/mockData';
import { IconStar } from './icons';

const NearbySection: React.FC = () => {
  return (
    <section className="mt-8 px-5">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-4 flex items-end justify-between"
      >
        <div>
          <h3 className="text-lg font-bold text-white">Lieux à proximité</h3>
          <p className="text-xs text-white/40">Établissements ouverts maintenant</p>
        </div>
        <motion.button
          whileHover={{ x: 3 }}
          className="text-xs font-medium text-violet-400"
        >
          Carte →
        </motion.button>
      </motion.div>

      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {venues.map((venue, i) => (
          <motion.div
            key={venue.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="group w-[140px] shrink-0 cursor-pointer sm:w-[155px]"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={venue.image}
                alt={venue.name}
                className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-110 sm:h-32"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0612] to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="truncate text-xs font-semibold text-white">{venue.name}</p>
                <p className="text-[10px] text-white/50">{venue.type}</p>
              </div>
              <span className="absolute right-2 top-2 flex items-center gap-0.5 rounded-full bg-black/60 px-2 py-0.5 text-[10px] text-amber-400 backdrop-blur-sm">
                <IconStar className="h-2.5 w-2.5" />
                {venue.rating}
              </span>
            </div>
            <p className="mt-2 text-center text-[10px] text-cyan-400/80">
              Ouvert jusqu&apos;à {venue.openUntil}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default NearbySection;
