import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import CategoryFilter from '../components/CategoryFilter';
import EventCard from '../components/EventCard';
import EventListItem from '../components/EventListItem';
import FeaturedHero from '../components/FeaturedHero';
import NearbySection from '../components/NearbySection';
import SearchBar from '../components/SearchBar';
import { events, EventCategory } from '../data/mockData';

const NoctisHomePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<EventCategory | 'all'>('all');
  const [activeNav, setActiveNav] = useState('home');

  const featuredEvent = events.find((e) => e.featured) ?? events[0];

  const filteredEvents = useMemo(
    () =>
      activeCategory === 'all'
        ? events.filter((e) => !e.featured)
        : events.filter((e) => e.category === activeCategory && !e.featured),
    [activeCategory]
  );

  const carouselEvents = useMemo(
    () => events.filter((e) => !e.featured).slice(0, 4),
    []
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a0612]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-700/30 blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-cyan-600/20 blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-pink-600/15 blur-[80px]"
        />
      </div>

      <div className="relative mx-auto max-w-md pb-28">
        <AppHeader />
        <SearchBar />
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        <FeaturedHero event={featuredEvent} />

        <section className="mt-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95 }}
            className="mb-4 flex items-end justify-between px-5"
          >
            <div>
              <h3 className="text-lg font-bold text-white">Tendances</h3>
              <p className="text-xs text-white/40">Les événements les plus populaires</p>
            </div>
            <motion.button whileHover={{ x: 3 }} className="text-xs font-medium text-violet-400">
              Tout voir →
            </motion.button>
          </motion.div>

          <div className="flex gap-4 overflow-x-auto px-5 pb-2 no-scrollbar">
            {carouselEvents.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>
        </section>

        <section className="mt-8 px-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4"
          >
            <h3 className="text-lg font-bold text-white">Prochaines sorties</h3>
            <p className="text-xs text-white/40">Filtré par catégorie sélectionnée</p>
          </motion.div>

          <div className="flex flex-col gap-3">
            {filteredEvents.map((event, i) => (
              <EventListItem key={event.id} event={event} index={i} />
            ))}
          </div>
        </section>

        <NearbySection />

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 px-5 pb-4"
        >
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-900/30 to-cyan-900/20 p-5 backdrop-blur-sm">
            <p className="text-sm font-semibold text-white">Rejoignez la communauté Noctis</p>
            <p className="mt-1 text-xs leading-relaxed text-white/50">
              Partagez vos expériences, échangez avec les établissements et découvrez les meilleures
              soirées près de chez vous.
            </p>
            <div className="mt-4 flex gap-3">
              {['Instagram', 'TikTok', 'X'].map((social) => (
                <motion.span
                  key={social}
                  whileHover={{ scale: 1.08, color: '#22d3ee' }}
                  className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/60 transition-colors"
                >
                  {social}
                </motion.span>
              ))}
            </div>
            <p className="mt-4 text-[10px] text-white/25">
              © 2026 Noctis · Mentions légales · Confidentialité
            </p>
          </div>
        </motion.footer>
      </div>

      <BottomNav active={activeNav} onChange={setActiveNav} />
    </div>
  );
};

export default NoctisHomePage;
