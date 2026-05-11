"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, CalendarHeart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Details() {
  const { t, isRtl } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="relative py-32 px-4 md:px-8 overflow-hidden bg-black flex flex-col items-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-5xl w-full z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-20">
          <h2 className={`text-3xl md:text-5xl text-gold mb-4 ${isRtl ? "font-cairo" : "font-cinzel"}`}>{t.weddingDetails}</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mb-4" />
          <p className={`text-2xl md:text-3xl text-gray-300 ${isRtl ? "font-cairo font-bold" : "font-great-vibes"}`}>{t.joinUs}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          {/* Church Details */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="glass-card p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center mb-6">
                <CalendarHeart className="text-gold w-8 h-8" />
              </div>
              <h3 className={`text-2xl text-white mb-2 tracking-wide ${isRtl ? "font-cairo" : "font-cinzel"}`}>{t.ceremony}</h3>
              <p className="font-cairo text-xl text-gold-light mb-6 leading-loose">
                {t.churchName}
              </p>
              
              <div className="flex items-center gap-3 text-gray-300 mb-2 font-inter">
                <Clock className="w-5 h-5 text-gold" />
                <span>6:00 PM</span>
              </div>
              
              <button className={`mt-8 flex items-center gap-2 text-sm uppercase tracking-widest border border-gold/50 px-6 py-3 rounded-full hover:bg-gold hover:text-black transition-all duration-300 ${isRtl ? "font-cairo" : "font-cinzel"}`}>
                <MapPin className="w-4 h-4" /> {t.viewMap}
              </button>
            </div>
          </motion.div>

          {/* Reception Details */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="glass-card p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center mb-6">
                <CalendarHeart className="text-gold w-8 h-8" />
              </div>
              <h3 className={`text-2xl text-white mb-2 tracking-wide ${isRtl ? "font-cairo" : "font-cinzel"}`}>{t.reception}</h3>
              <p className="font-cairo text-xl text-gold-light mb-6 leading-loose">
                {t.hallName}
              </p>
              
              <div className="flex items-center gap-3 text-gray-300 mb-2 font-inter">
                <Clock className="w-5 h-5 text-gold" />
                <span>8:30 PM</span>
              </div>
              
              <button className={`mt-8 flex items-center gap-2 text-sm uppercase tracking-widest border border-gold/50 px-6 py-3 rounded-full hover:bg-gold hover:text-black transition-all duration-300 ${isRtl ? "font-cairo" : "font-cinzel"}`}>
                <MapPin className="w-4 h-4" /> {t.viewMap}
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
